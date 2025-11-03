<script setup>
import TemplatePackages from "@/components/Home/TemplatePackages.vue";
import ThemeController from "@/components/Home/ThemeController.vue";
import ComponentsPreview from "@/components/Home/ComponentsPreview.vue";
import Guide from "@/components/Home/Guide.vue";

const title = document.title;
const currentHostname = window.location.hostname;
const demoHostname = "tpl-vue3-tailwind4-daisyui5.brown.sk";
const githubRepo = "https://github.com/martinille/starter-template-vite-vue3-sass-tailwind4-daisyui5";
const backgroundImageUrl = "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)"
</script>

<template>
	<div
  className="hero min-h-screen"
 :style="{ backgroundImage: backgroundImageUrl }"
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
      <p className="mb-5">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>
	
</template>

<style scoped lang="scss">

</style>