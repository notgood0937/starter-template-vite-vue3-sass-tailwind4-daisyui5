<script setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
const router = useRouter();

import { useSubscriptionStore } from "@/store/useSubscriptionStore";

const store = useSubscriptionStore();

onMounted(() => {
  store.fetchPlans(); // 自动加载（首次会请求，之后不会）
});

function openPayPage(id) {
  console.log("id----", id);
  const url = router.resolve({ name: "cryptoPayment", query: { id } });
  window.open(url.href, "_blank");
}
</script>

<template>
  <div>
    <h2 class="text-2xl font-bold mb-4">Purchase New Subscription</h2>
    <!-- 🟡 网络错误显示 -->
    <div
      v-if="store.error"
      class="alert alert-error shadow-lg max-w-lg mx-auto mb-6"
    >
      <span>{{ store.error }}</span>
    </div>

    <!-- 🟣 Skeleton Loading 占位 -->
    <div
      v-if="store.loading"
      class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
    >
      <div
        v-for="i in 6"
        :key="'skeleton' + i"
        class="card card-border border-base-300 bg-base-300 p-4 shadow-sm animate-pulse"
      >
        <div class="h-6 bg-base-100 rounded w-1/2 mx-auto mb-4"></div>
        <div class="h-40 bg-base-100 rounded"></div>
      </div>
    </div>
    <!-- 正常内容 -->
    <div v-else-if="store.loaded" class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div
        v-for="(plan, index) in store.plans"
        :key="index"
        class="card bg-base-100 shadow-xl transition-all duration-300 transform hover:-translate-y-2"
      >
        <div class="card-body">
          <h3 class="card-title">{{ plan.data.name }}</h3>
          <p>{{ plan.data.desc }}</p>
          <p class="text-lg font-bold mt-2">
            {{ plan.data.price }}{{ plan.data.currency }}/month
          </p>
          <button
            class="btn btn-primary mt-4"
            @click="openPayPage(plan.data.id)"
          >
            Subscribe
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
