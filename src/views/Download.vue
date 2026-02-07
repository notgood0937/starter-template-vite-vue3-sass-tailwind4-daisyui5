<script setup>
import laptop from "@/assets/images/laptop.png";
import phone from "@/assets/images/phone.png";
const downloadLinks = {
  android: "#",
  ios: "#",
  mac: "#",
};
</script>

<template>
  <div class="min-h-screen bg-base-100 flex flex-col items-center px-6 py-12">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl w-full">
      <!-- Signal for Mobile -->
      <div class="card bg-base-200 p-6 rounded-3xl shadow-lg">
        <h2 class="text-4xl font-bold text-center mb-6">App for Mobile</h2>
        <div class="rounded-2xl p-6 flex justify-center">
          <img
            :src="phone"
            alt="app for Mobile"
            class="rounded-2xl max-h-96 lg:h-80 object-contain"
          />
        </div>
        <div class="flex justify-center gap-4 mt-6">
          <a :href="downloadLinks.android" class="btn btn-primary text-lg px-8">
            Android
          </a>
          <a :href="downloadLinks.ios" class="btn btn-primary text-lg px-8">
            iPhone or iPad
          </a>
        </div>
      </div>

      <!-- Signal for Desktop -->
      <div class="card bg-base-200 p-6 rounded-3xl shadow-lg">
        <h2 class="text-4xl font-bold text-center mb-6">App for Desktop</h2>
        <div class="rounded-2xl p-6 flex justify-center">
          <img
            :src="laptop"
            alt="app for Mac"
            class="rounded-2xl max-h-96 lg:h-80 object-contain"
          />
        </div>
        <div class="flex justify-center mt-6">
          <a :href="downloadLinks.mac" class="btn btn-primary text-lg px-10">
            Download for Mac
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
