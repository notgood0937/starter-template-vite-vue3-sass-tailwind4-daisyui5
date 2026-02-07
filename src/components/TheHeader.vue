<script setup>
import { useRouter, useRoute } from "vue-router";
import { computed } from "vue";
import ThemeControllerMini from "@/components/ThemeControllerMini.vue";
import { useUserStore } from "@/store/useUserStore.js";

const userStore = useUserStore();
const router = useRouter();
const route = useRoute(); //用于获取当前路由状态

const title = "App";

// 将菜单项配置化，方便同时在移动端和桌面端渲染，避免代码重复
const menuItems = [
  { label: "Get App", name: "downloadPage" },
  { label: "Subscription", name: "componentsPreview" }, // 修正了拼写错误
];

const onLogout = () => {
  userStore.logout();
  router.push({ name: "login" });
};

// 判断是否登录
const isLoggedIn = computed(() => userStore.getIsLoggedIn);
</script>

<template>
  <!-- 增加 sticky top-0 z-50 让导航栏吸顶且层级最高 -->
  <div class="navbar bg-base-100 shadow-sm sticky top-0 z-50">
    <!-- 1. 左侧区域 (Navbar Start) -->
    <div class="navbar-start">
      <!-- 移动端汉堡菜单 (仅在 lg 以下显示) -->
      <div class="dropdown">
        <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h8m-8 6h16"
            />
          </svg>
        </div>
        <ul
          tabindex="0"
          class="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
        >
          <li v-for="item in menuItems" :key="item.name">
            <router-link
              :to="{ name: item.name }"
              :class="{ active: route.name === item.name }"
            >
              {{ item.label }}
            </router-link>
          </li>
        </ul>
      </div>

      <!-- Logo -->
      <router-link
        :to="{ name: 'home' }"
        class="btn btn-ghost text-xl font-bold"
      >
        {{ title }}
      </router-link>
    </div>

    <!-- 2. 中间区域 (Navbar Center) - 仅桌面端显示 -->
    <div class="navbar-center hidden lg:flex">
      <ul class="menu menu-horizontal px-1 gap-2">
        <li v-for="item in menuItems" :key="item.name">
          <router-link
            :to="{ name: item.name }"
            :class="{ active: route.name === item.name }"
            class="font-medium"
          >
            {{ item.label }}
          </router-link>
        </li>
      </ul>
    </div>

    <!-- 3. 右侧区域 (Navbar End) -->
    <div class="navbar-end gap-2">
      <!-- 主题切换器 (稍微调整 margin) -->
      <ThemeControllerMini class="hidden sm:flex mr-2" />

      <!-- 用户头像下拉菜单 -->
      <div class="dropdown dropdown-end">
        <div
          tabindex="0"
          role="button"
          class="btn btn-ghost btn-circle avatar placeholder"
        >
          <div class="grid place-items-center">
            <!-- 如果有头像URL可以放 img，没有则显示图标 -->
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="w-6 h-6 opacity-70"
            >
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="10" r="3" />
              <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
            </svg>
          </div>
        </div>

        <!-- 下拉内容 -->
        <ul
          tabindex="0"
          class="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow border border-base-200"
        >
          <!-- 已登录状态 -->
          <template v-if="isLoggedIn">
            <li>
              <router-link
                :to="{ name: 'subscription-list' }"
                class="justify-between"
              >
                Profile
                <span class="badge badge-sm badge-primary">New</span>
              </router-link>
            </li>
            <li>
              <button @click="onLogout" class="text-error">Logout</button>
            </li>
          </template>

          <!-- 未登录状态 -->
          <template v-else>
            <li>
              <router-link :to="{ name: 'login' }">Log in</router-link>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 可以添加一些过渡动画，但 daisyUI 的默认样式通常足够 */
</style>
