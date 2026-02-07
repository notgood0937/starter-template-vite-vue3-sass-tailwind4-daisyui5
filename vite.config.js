import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  base: process.env.BASE_URL,
  plugins: [vue(), tailwindcss()],
  css: {
    devSourcemap: mode === "development",
  },
  server: {
    host: true, // ✅ 允许通过局域网 IP 访问
    port: 5173, // 你想用的端口
    cors: true, // 允许跨域（可选）
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
}));
