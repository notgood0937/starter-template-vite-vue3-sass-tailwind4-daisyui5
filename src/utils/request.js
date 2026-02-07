// src/utils/request.js
import axios from "axios";
import { useUserStore } from "@/store/useUserStore.js";
const userStore = useUserStore();

const httpUrl = "http://localhost:8080";

// 创建 axios 实例
const service = axios.create({
  baseURL: httpUrl, // .env 中配置的接口前缀，如 /api
  timeout: 15000, // 请求超时 15 秒
  headers: {
    "Content-Type": "application/json",
  },
});

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    // 统一添加 token（示例）
    const token = userStore.getAccessToken;
    console.log("header token", token);
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    console.log("request config", config);
    return config;
  },
  (error) => {
    console.error("Request Error:", error);
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    // 假设后端返回结构: { code: 0, data: ..., msg: '' }
    console.log("data", response);
    const res = response.data;
    console.log("data", res);

    // 成功码（根据实际项目调整）
    if (res.success) {
      return res; // 直接返回业务数据
    }

    return Promise.reject(new Error(res.msg || "Error"));
  },
  (error) => {
    const { response } = error;

    if (response) {
      const { status } = response;
      let msg = "";

      switch (status) {
        case 401:
          msg = "登录已失效，请重新登录";
          break;
        case 403:
          msg = "无权限访问";
          break;
        case 404:
          msg = "接口不存在";
          break;
        case 500:
          msg = "服务器内部错误";
          break;
        default:
          msg = response.data?.msg || `HTTP ${status}`;
      }
      console.log("错误信息", msg);
    } else if (error.message.includes("timeout")) {
      const msg = "请求超时，请稍后重试";
    } else {
      const msg = "网络异常，请检查网络连接";
    }

    return Promise.reject(error);
  }
);

// 封装请求方法
const request = {
  get(url, params = {}, config = {}) {
    return service.get(url, { params, ...config });
  },

  post(url, data = {}, config = {}) {
    return service.post(url, data, config);
  },

  put(url, data = {}, config = {}) {
    return service.put(url, data, config);
  },

  patch(url, data = {}, config = {}) {
    return service.patch(url, data, config);
  },

  delete(url, config = {}) {
    return service.delete(url, config);
  },
};

export default request;
