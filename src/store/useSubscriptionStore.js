import { defineStore } from "pinia";
import request from "@/utils/request";
import { markRaw } from "vue";
import SubscriptionPlanCard from "@/components/ComponentsPreview/SubscriptionPlanCard.vue";

export const useSubscriptionStore = defineStore("subscription", {
  state: () => ({
    plans: [],
    loaded: false, // 是否已成功加载
    loading: false, // 正在加载
    error: null, // 错误信息
  }),

  actions: {
    async fetchPlans(force = false) {
      if (this.loaded && !force) return;

      this.loading = true;
      this.error = null;

      try {
        const res = await request.get("/p/products/?skip=0&limit=10");

        this.plans = res.data.map((item) => ({
          title: item.name,
          component: markRaw(SubscriptionPlanCard),
          data: {
            id: item.id,
            name: item.name,
            date: item.description,
            price: item.price,
            discountPrice: item.discount_price,
            currency: item.currency,
          },
        }));

        this.loaded = true;
      } catch (err) {
        console.error("获取订阅数据失败", err);
        this.error = "无法加载订阅计划，请检查网络后重试。";
        this.loaded = false; // 标记为未成功加载
      } finally {
        this.loading = false;
      }
    },

    // 手动重试
    retry() {
      return this.fetchPlans(true);
    },
  },
});
