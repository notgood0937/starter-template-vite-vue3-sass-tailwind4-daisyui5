<template>
  <button
    class="flex items-center w-full px-3 py-2 rounded-md transition-all duration-200"
    :class="
      activeTab === tab
        ? 'bg-primary text-white shadow-md scale-[1.02]'
        : 'hover:bg-base-300 text-base-content'
    "
    @click="$emit('click')"
  >
    <component :is="IconComponent" class="w-5 h-5 mr-3" />
    <span>{{ label }}</span>
  </button>
</template>

<script setup>
import { computed } from "vue";
import * as icons from "lucide-vue-next";

const props = defineProps({
  icon: String,
  label: String,
  tab: String,
  activeTab: String,
});

const IconComponent = computed(() => icons[props.icon] || null);
</script>
