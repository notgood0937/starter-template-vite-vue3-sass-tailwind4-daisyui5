<template>
  <RouterLink
    :to="to"
    class="flex items-center w-full px-3 py-2 rounded-md transition-all duration-200"
    :class="
      isActive
        ? 'bg-primary text-white shadow-md scale-[1.02]'
        : 'hover:bg-base-300 text-base-content'
    "
  >
    <component :is="IconComponent" class="w-5 h-5 mr-3" />
    <span>{{ label }}</span>
  </RouterLink>
</template>

<script setup>
import { computed } from "vue";
import { useRoute, RouterLink } from "vue-router";
import * as icons from "lucide-vue-next";

const props = defineProps({
  icon: String,
  label: String,
  to: [String, Object],
});

const route = useRoute();

const isActive = computed(() => {
  // 当前路由是否匹配到这个 sidebar 项
  if (typeof props.to === "string") return route.path === props.to;
  if (props.to?.name) return route.name === props.to.name;
  return false;
});

const IconComponent = computed(() => icons[props.icon] || null);
</script>
