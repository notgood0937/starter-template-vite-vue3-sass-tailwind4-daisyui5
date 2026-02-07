<script setup>
import { ref, computed, watch } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";
import { useUserStore } from "@/store/useUserStore.js";
import request from "@/utils/request";
const userStore = useUserStore();

const router = useRouter();

const username = ref("");
const password = ref("");

// 错误信息
const usernameError = ref("");
const passwordError = ref("");
const submitError = ref("");

// 实时校验
watch(username, (val) => {
  if (!val) usernameError.value = "Username is required.";
  else if (val.length < 3)
    usernameError.value = "Username must be at least 3 characters.";
  else usernameError.value = "";
});

watch(password, (val) => {
  if (!val) passwordError.value = "Password is required.";
  else if (val.length < 6)
    passwordError.value = "Password must be at least 6 characters.";
  else passwordError.value = "";
});

// 按钮是否可用
const isFormValid = computed(
  () =>
    username.value &&
    password.value &&
    !usernameError.value &&
    !passwordError.value
);

// 登录逻辑
const handleLogin = async () => {
  if (!isFormValid.value) return;

  try {
    const res = await request.post("/p/users/login", {
      username: username.value,
      password: password.value,
    });

    if (res.success) {
      alert("Login successful!");

      submitError.value = "";
      userStore.login(
        res.data.user,
        res.data.access_token,
        res.data.refresh_token
      );
      userStore.isLoggedIn = true;
      router.push("/profile");
      router.push({ name: "home" }); // 登录成功跳转主页
    }
  } catch (err) {
    submitError.value =
      err.response?.data?.message || "Invalid username or password.";
  }
};
</script>

<template>
  <div
    class="hero bg-base-200 min-h-screen flex items-center justify-center px-4"
  >
    <div class="hero-content w-full flex flex-col items-center">
      <div class="text-center mb-6">
        <h1 class="text-5xl font-bold">Login now!</h1>
      </div>

      <div class="card bg-base-100 w-full max-w-md shadow-2xl">
        <div class="card-body">
          <fieldset class="fieldset flex flex-col justify-between">
            <!-- Username -->
            <label class="label">User Name</label>
            <input
              v-model="username"
              type="text"
              class="input w-full"
              placeholder="Enter your username"
            />
            <p v-if="usernameError" class="text-error text-sm mt-1">
              {{ usernameError }}
            </p>

            <!-- Password -->
            <label class="label mt-2">Password</label>
            <input
              v-model="password"
              type="password"
              class="input w-full"
              placeholder="Enter your password"
            />
            <p v-if="passwordError" class="text-error text-sm mt-1">
              {{ passwordError }}
            </p>

            <!-- 忘记密码 -->
            <div class="mt-2">
              <a href="#" class="link link-hover text-sm">Forgot password?</a>
            </div>

            <!-- 登录按钮 -->
            <div class="flex flex-col w-full mt-4 rounded-xl overflow-hidden">
              <button
                :disabled="!isFormValid"
                @click="handleLogin"
                class="btn btn-neutral mt-4 rounded-xl text-lg sm:btn-sm md:btn-md lg:btn-lg"
              >
                Login
              </button>
            </div>

            <!-- 提交错误提示 -->
            <p v-if="submitError" class="text-error text-sm text-center mt-2">
              {{ submitError }}
            </p>

            <!-- 注册提示 -->
            <router-link
              :to="{ name: 'register' }"
              class="text-center text-sm py-2 link link-primary"
            >
              Don't have an account? Register now
            </router-link>
          </fieldset>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.label {
  font-weight: 600;
}

.text-error {
  color: #dc2626;
}
</style>
