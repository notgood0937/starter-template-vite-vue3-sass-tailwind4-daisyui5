<script setup>
import { ref } from "vue";

const subscriptions = ref([
  { name: "Premium Membership", active: true, expireAt: "2025-12-01" },
  { name: "Cloud Storage Add-on", active: false, expireAt: "2024-10-15" },
]);

function cancelSubscription(index) {
  const name = subscriptions.value[index].name;
  if (confirm(`Are you sure you want to cancel ${name}?`)) {
    subscriptions.value[index].active = false;
  }
}
</script>

<template>
  <div>
    <h2 class="text-2xl font-bold mb-4">My Subscriptions</h2>
    <div class="overflow-x-auto w-full">
      <table class="table">
        <thead>
          <tr>
            <th>Service Name</th>
            <th>Status</th>
            <th>Expiration Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(sub, index) in subscriptions" :key="index">
            <td>{{ sub.name }}</td>
            <td>
              <span
                class="badge"
                :class="sub.active ? 'badge-success' : 'badge-ghost'"
              >
                {{ sub.active ? "Active" : "Expired" }}
              </span>
            </td>
            <td>{{ sub.expireAt }}</td>
            <td>
              <button class="btn btn-sm" @click="cancelSubscription(index)">
                Cancel
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
