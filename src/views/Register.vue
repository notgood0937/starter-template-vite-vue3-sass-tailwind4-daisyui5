<script setup>
import { ref, computed, watch } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";
import request from "@/utils/request";

const router = useRouter();

const username = ref("");
const password = ref("");
const confirmPassword = ref("");

// 单独的错误提示字段
const usernameError = ref("");
const passwordError = ref("");
const confirmPasswordError = ref("");

// 表单整体错误信息（用于后端返回的错误）
const submitError = ref("");

// 实时验证逻辑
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

watch([password, confirmPassword], ([p, c]) => {
  if (!c) confirmPasswordError.value = "Please confirm your password.";
  else if (p !== c) confirmPasswordError.value = "Passwords do not match.";
  else confirmPasswordError.value = "";
});

// 所有验证通过后才能点击注册
const isFormValid = computed(
  () =>
    !usernameError.value &&
    !passwordError.value &&
    !confirmPasswordError.value &&
    username.value &&
    password.value &&
    confirmPassword.value
);

const handleRegister = async () => {
  if (!isFormValid.value) return;

  submitError.value = "";

  try {
    const result = await request.post("/p/users/register", {
      username: username.value,
      password: password.value,
      referred_by_code: "ABC123DE",
    });

    console.log("注册结果", result);

    if (result.success) {
      alert("Registration successful!");
      router.push({ name: "login" });
    }
  } catch (err) {
    submitError.value = err.response?.data?.message || "Registration failed.";
  }
};
</script>

<template>
  <div
    class="hero bg-base-200 min-h-screen flex items-center justify-center px-4"
  >
    <div class="hero-content w-full flex flex-col items-center">
      <div class="text-center mb-6">
        <h1 class="text-5xl font-bold">Register</h1>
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

            <!-- Confirm Password -->
            <label class="label mt-2">Confirm Password</label>
            <input
              v-model="confirmPassword"
              type="password"
              class="input w-full"
              placeholder="Confirm your password"
            />
            <p v-if="confirmPasswordError" class="text-error text-sm mt-1">
              {{ confirmPasswordError }}
            </p>

            <!-- 提交错误 -->
            <p v-if="submitError" class="text-error text-sm text-center mt-2">
              {{ submitError }}
            </p>

            <!-- 注册按钮 -->
            <div class="flex flex-col w-full mt-4 rounded-xl overflow-hidden">
              <button
                :disabled="!isFormValid"
                @click="handleRegister"
                class="btn btn-neutral mt-4 rounded-xl text-lg sm:btn-sm md:btn-md lg:btn-lg"
              >
                Register
              </button>
            </div>

            <!-- 登录提示 -->
            <router-link
              :to="{ name: 'login' }"
              class="text-center text-sm py-2 link link-primary"
            >
              Already have an account? Sign In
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
