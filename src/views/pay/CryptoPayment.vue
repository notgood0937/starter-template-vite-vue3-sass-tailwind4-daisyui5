<script setup>
import { ref, onMounted, onUnmounted, computed } from "vue";
import QRCode from "qrcode";
import { useRoute } from "vue-router";
import request from "@/utils/request";
import { useUserStore } from "@/store/useUserStore.js";

// 模拟复制功能的 Toast 提示（如果项目中没有集成 Toast 库，可以用 alert 代替或集成 element-plus/vant 等）
const showToast = (msg) => alert(msg);

const userStore = useUserStore();
const userInfo = computed(() => userStore.getUserInfo);
const route = useRoute();
const id = route.query.id;

// --- 状态变量 ---
const step = ref(1);
const loading = ref(false); // 全局加载状态
const estimating = ref(false); // 估价接口加载状态
const productData = ref(null);

// 资产与金额
const selectedAsset = ref("FIL");
const amount = ref(0.0); // 需支付的加密货币数量
const usdValue = ref(0.0); // 对应的法币价值

// 支付信息
const paymentAddress = ref(""); // 真实的收款地址
const qrCodeUrl = ref("");
const orderId = ref(""); // 订单ID，用于查询状态

// 倒计时与状态
const timeLeft = ref(0);
let timerInterval = null;
let statusInterval = null;
const paymentStatus = ref("waiting"); // waiting, processing, success

// 格式化倒计时 MM:SS
const formattedTime = computed(() => {
  if (timeLeft.value <= 0) return "00:00";
  const m = Math.floor(timeLeft.value / 60)
    .toString()
    .padStart(2, "0");
  const s = (timeLeft.value % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
});

// 判断是否已过期
const isExpired = computed(() => timeLeft.value <= 0 && step.value === 2);

// --- 方法 ---

// 初始化加载
onMounted(async () => {
  if (!id) return;
  loading.value = true;
  try {
    const res = await request.get(`/p/products/${id}`);
    productData.value = res.data;
    usdValue.value = res.data.price;
    // 初始估价
    await estimate(res.data.price, res.data.currency, selectedAsset.value);
  } catch (err) {
    console.error("获取产品失败", err);
  } finally {
    loading.value = false;
  }
});

// 组件销毁时清除定时器
onUnmounted(() => {
  clearInterval(timerInterval);
  clearInterval(statusInterval);
});

// 切换资产时重新估价
async function onAssetChange() {
  if (!productData.value) return;
  await estimate(
    usdValue.value,
    productData.value.currency || "USD",
    selectedAsset.value
  );
}

// 估价函数
async function estimate(price, from, to) {
  estimating.value = true;
  try {
    const res = await request.post(`/p/estimate/price`, {
      amount: price,
      currency_from: from,
      currency_to: to,
    });
    // 确保转换为数字并保留合理精度
    amount.value = parseFloat(res.data.estimated_amount);
  } catch (err) {
    console.error("估价失败", err);
    amount.value = 0;
  } finally {
    estimating.value = false;
  }
}

// 下一步：创建订单
async function nextStep() {
  if (amount.value <= 0) return;

  loading.value = true;
  try {
    await createPayment();
    step.value = 2;
  } catch (err) {
    console.error("创建订单失败", err);
  } finally {
    loading.value = false;
  }
}

// 创建支付订单 API
async function createPayment() {
  const res = await request.post(`/o/payments`, {
    price_amount: productData.value.price,
    price_currency: productData.value.currency,
    pay_currency: selectedAsset.value,
    order_description: productData.value.description,
    user_id: userInfo.value.id,
    product_id: productData.value.id,
    quantity: 1,
  });

  const nowPayment = res.data.NowPayment;

  // 关键修复：使用接口返回的地址，而不是写死的
  paymentAddress.value = nowPayment.pay_address;
  orderId.value = nowPayment.order_id;

  // 生成二维码
  qrCodeUrl.value = await QRCode.toDataURL(nowPayment.pay_address, {
    margin: 2,
    width: 200,
  });

  if (nowPayment.expiration_estimate_date) {
    startTimer(nowPayment.expiration_estimate_date);
  }
  startStatusPolling(); // 开始轮询支付状态
}

// 返回第一步
function backFirst() {
  step.value = 1;
  // 清除定时器
  clearInterval(timerInterval);
  clearInterval(statusInterval);
  paymentStatus.value = "waiting";
}

// 倒计时逻辑
function startTimer(expirationDateStr) {
  // 清除旧定时器
  clearInterval(timerInterval);

  const targetTime = new Date(expirationDateStr).getTime();

  // 立即执行一次计算，避免等待1秒
  const calculate = () => {
    const now = Date.now();
    const diff = Math.floor((targetTime - now) / 1000); // 毫秒转秒

    if (diff > 0) {
      timeLeft.value = diff;
    } else {
      timeLeft.value = 0;
      clearInterval(timerInterval);
      // 这里可以处理过期逻辑，比如提示用户订单已失效
      // handleExpired();
    }
  };

  calculate(); // 立即运行一次
  timerInterval = setInterval(calculate, 1000);
}

// 轮询支付状态 (模拟)
function startStatusPolling() {
  clearInterval(statusInterval);
  statusInterval = setInterval(async () => {
    try {
      // 示例：调用查询状态接口
      const res = await request.get(`/o/payments/${orderId.value}`);
      console.log("查询支付状态", res.data);
      const status = res.data.payment_status;

      if (status === "finished") {
        paymentStatus.value = "success";
        clearInterval(statusInterval);
        clearInterval(timerInterval);
      } else if (status === "confirming") {
        paymentStatus.value = "processing";
      }

      console.log("Polling status check...");
    } catch (e) {
      console.error(e);
    }
  }, 5000); // 每5秒查一次
}

// 复制功能
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("Copied successfully!");
  } catch (err) {
    console.error("Failed to copy", err);
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-base-200 px-4">
    <div
      class="card w-full max-w-lg bg-base-100 shadow-xl p-6 transition-all duration-300"
    >
      <!-- 全局 Loading (如数据未加载) -->
      <div
        v-if="loading && !productData && step === 1"
        class="flex justify-center py-10"
      >
        <span class="loading loading-spinner loading-lg text-primary"></span>
      </div>

      <!-- Step 1: 选择资产 -->
      <div v-else-if="step === 1" class="space-y-6 animate-fade-in">
        <div class="flex space-x-2">
          <button class="btn btn-sm btn-primary">1. Choose asset</button>
          <button class="btn btn-sm btn-disabled">2. Send deposit</button>
        </div>

        <div>
          <label class="label">
            <span class="label-text font-semibold">Select asset</span>
          </label>
          <select
            v-model="selectedAsset"
            @change="onAssetChange"
            class="select select-bordered w-full focus:outline-none focus:ring-2 focus:ring-primary"
            :disabled="estimating"
          >
            <option value="FIL">FIL (Filecoin)</option>
            <option value="BTC">BTC (Bitcoin)</option>
            <option value="ETH">ETH (Ethereum)</option>
            <option value="USDT">USDT (Tether)</option>
          </select>
        </div>

        <div class="bg-base-200 p-4 rounded-lg relative">
          <p class="text-sm text-gray-500 mb-1">Amount to pay</p>

          <!-- 估价 Loading 状态 -->
          <div
            v-if="estimating"
            class="absolute inset-0 bg-base-200/80 flex items-center justify-center z-10"
          >
            <span class="loading loading-spinner loading-sm"></span>
          </div>

          <p class="text-2xl font-bold font-mono break-all">
            {{ amount }} {{ selectedAsset }}
          </p>
          <p class="text-sm text-gray-400">~ ${{ usdValue }}</p>
        </div>

        <button
          class="btn btn-primary w-full"
          @click="nextStep"
          :disabled="estimating || loading || amount <= 0"
        >
          <span
            v-if="loading"
            class="loading loading-spinner loading-xs"
          ></span>
          {{ loading ? "Processing..." : "Next step" }}
        </button>
      </div>

      <!-- Step 2: 扫码支付 -->
      <div v-else-if="step === 2" class="flex flex-col gap-6 animate-fade-in">
        <!-- 顶部导航与倒计时 -->
        <div class="flex justify-between items-center">
          <div class="flex space-x-2">
            <button class="btn btn-sm btn-outline btn-ghost" @click="backFirst">
              ← Back
            </button>
            <button class="btn btn-sm btn-primary pointer-events-none">
              2. Send deposit
            </button>
          </div>

          <!-- 动态倒计时 -->
          <div
            class="flex items-center text-error font-mono bg-error/10 px-2 py-1 rounded"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-4 h-4 mr-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{{ formattedTime }}</span>
          </div>
        </div>

        <div class="flex flex-col lg:flex-row gap-6">
          <!-- 左侧：QR与详情 -->
          <div class="flex-1 space-y-4">
            <!-- QR Code 区域 -->
            <div
              class="flex flex-col items-center bg-base-50 p-4 rounded-xl border border-base-200"
            >
              <div class="bg-white p-2 rounded-lg shadow-sm">
                <img
                  :src="qrCodeUrl"
                  alt="Payment QR Code"
                  class="rounded w-40 h-40 object-contain"
                />
              </div>
              <p class="text-xs text-gray-400 mt-2">
                Only send {{ selectedAsset }} to this address
              </p>
            </div>

            <!-- 金额与地址 (带复制功能) -->
            <div class="space-y-3">
              <!-- Amount -->
              <div class="form-control">
                <label class="label cursor-pointer pb-0">
                  <span class="label-text text-xs text-gray-500"
                    >Total Amount</span
                  >
                  <span
                    class="label-text-alt text-primary cursor-pointer"
                    @click="copyToClipboard(amount)"
                    >Copy</span
                  >
                </label>
                <div
                  class="flex items-center justify-between bg-base-200 px-3 py-2 rounded-lg"
                  @click="copyToClipboard(amount)"
                >
                  <span class="font-bold font-mono">{{ amount }}</span>
                  <span class="badge badge-ghost">{{ selectedAsset }}</span>
                </div>
              </div>

              <!-- Address -->
              <div class="form-control">
                <label class="label cursor-pointer pb-0">
                  <span class="label-text text-xs text-gray-500"
                    >Wallet Address</span
                  >
                  <span
                    class="label-text-alt text-primary cursor-pointer"
                    @click="copyToClipboard(paymentAddress)"
                    >Copy</span
                  >
                </label>
                <div
                  class="bg-base-200 px-3 py-2 rounded-lg break-all font-mono text-xs flex items-center justify-between group cursor-pointer"
                  @click="copyToClipboard(paymentAddress)"
                >
                  <span>{{ paymentAddress }}</span>
                  <!-- 复制图标 -->
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4 text-gray-400 group-hover:text-primary transition"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- 右侧：状态进度条 (竖向) -->
          <div
            class="w-full lg:w-1/3 flex flex-col justify-center border-l border-base-300 pl-0 lg:pl-6 space-y-6"
          >
            <!-- State 1: Waiting -->
            <div
              class="flex items-center space-x-3 transition-opacity duration-300"
              :class="{
                'opacity-100': paymentStatus === 'waiting',
                'opacity-40': paymentStatus !== 'waiting',
              }"
            >
              <div>
                <div
                  class="rounded-full w-8 h-8 flex items-center justify-center"
                  :class="
                    paymentStatus === 'waiting'
                      ? 'bg-primary text-white animate-pulse'
                      : 'bg-gray-200'
                  "
                >
                  <span class="text-lg">💰</span>
                </div>
              </div>
              <div>
                <p class="font-semibold text-sm">Waiting for payment</p>
                <p
                  class="text-xs text-gray-400"
                  v-if="paymentStatus === 'waiting'"
                >
                  Please send funds
                </p>
              </div>
            </div>

            <!-- State 2: Processing -->
            <div
              class="flex items-center space-x-3 transition-opacity duration-300"
              :class="{
                'opacity-100': paymentStatus === 'processing',
                'opacity-40': paymentStatus !== 'processing',
              }"
            >
              <div>
                <div
                  class="rounded-full w-8 h-8 flex items-center justify-center"
                  :class="
                    paymentStatus === 'processing'
                      ? 'bg-warning text-white animate-spin'
                      : 'bg-gray-200'
                  "
                >
                  <span class="text-lg" v-if="paymentStatus !== 'processing'"
                    >⏳</span
                  >
                  <span v-else>↻</span>
                </div>
              </div>
              <div>
                <p class="font-semibold text-sm">Processing</p>
                <p
                  class="text-xs text-gray-400"
                  v-if="paymentStatus === 'processing'"
                >
                  Confirming on blockchain...
                </p>
              </div>
            </div>

            <!-- State 3: Success -->
            <div
              class="flex items-center space-x-3 transition-opacity duration-300"
              :class="{
                'opacity-100': paymentStatus === 'success',
                'opacity-40': paymentStatus !== 'success',
              }"
            >
              <div>
                <div
                  class="rounded-full w-8 h-8 flex items-center justify-center"
                  :class="
                    paymentStatus === 'success'
                      ? 'bg-success text-white'
                      : 'bg-gray-200'
                  "
                >
                  <span class="text-lg">👍</span>
                </div>
              </div>
              <p class="font-semibold text-sm">Success!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.5s ease-in-out;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
