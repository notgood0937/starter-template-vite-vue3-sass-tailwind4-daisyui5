<script setup>
import { ref } from "vue";

const plans = ref([
  { name: "Basic Plan", price: "$9.9", desc: "100 requests per month" },
  { name: "Pro Plan", price: "$29.9", desc: "1,000 requests per month" },
  {
    name: "Enterprise Plan",
    price: "$99.9",
    desc: "Unlimited + Priority Support",
  },
]);
</script>

<template>
  <div>
    <h2 class="text-2xl font-bold mb-4">Purchase New Subscription</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div
        v-for="(plan, index) in plans"
        :key="index"
        class="card bg-base-100 shadow-xl"
      >
        <div class="card-body">
          <h3 class="card-title">{{ plan.name }}</h3>
          <p>{{ plan.desc }}</p>
          <p class="text-lg font-bold mt-2">{{ plan.price }}/month</p>
          <button class="btn btn-primary mt-4" @click="subscribe(plan)">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
