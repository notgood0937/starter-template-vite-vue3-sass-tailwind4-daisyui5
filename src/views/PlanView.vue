<script setup>
import { onMounted } from "vue";
import { useSubscriptionStore } from "@/store/useSubscriptionStore";

const store = useSubscriptionStore();

onMounted(() => {
  store.fetchPlans(); // 自动加载（首次会请求，之后不会）
});
</script>

<template>
  <div class="container-center">
    <h1 class="text-center">Components Preview</h1>
    <p class="text-center text-base text-base-content/70">
      Preview of the some components built with DaisyUI and Tailwind CSS.
    </p>
    <p class="text-center text-base text-base-content/70 mb-16">
      You can find the source code in the
      <code><span class="icon">📁</span>src/components/ComponentsPreview</code>
      directory.
    </p>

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

    <!-- 🟢 正常内容 -->
    <div
      v-else-if="store.loaded"
      class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
    >
      <div
        class="card card-border border-base-300 bg-base-300 p-4 shadow-sm"
        v-for="c in store.plans"
        :key="c.title"
      >
        <h3 class="text-center mb-4">{{ c.title }}</h3>
        <div class="flex place-content-center" v-if="c.component">
          <component :is="c.component" :data="c.data" />
        </div>
      </div>
    </div>
  </div>
</template>
