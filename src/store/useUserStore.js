// src/stores/useUserStore.js
import { defineStore } from "pinia";

export const useUserStore = defineStore("user", {
  // state: 全局变量
  state: () => ({
    userInfo: null,
    accessToken: null,
    refreshToken: null,
    isLoggedIn: false,
  }),

  // getters: 计算属性（类似 Vue 的 computed）
  getters: {
    getUserInfo: (state) => state.userInfo,
    getAccessToken: (state) => state.accessToken,
    getRefreshToken: (state) => state.refreshToken,
    getIsLoggedIn: (state) => state.isLoggedIn,
  },

  // actions: 修改状态的方法（类似 methods）
  actions: {
    login(userInfo, accessToken, refreshToken) {
      this.userInfo = userInfo;
      this.accessToken = accessToken;
      this.refreshToken = refreshToken;
      this.isLoggedIn = true;
    },
    logout() {
      this.userInfo = null;
      this.accessToken = null;
      this.refreshToken = null;
      this.isLoggedIn = false;
    },
  },

  persist: {
    key: "user-store",
    storage: localStorage, // 或 sessionStorage
  },
});
