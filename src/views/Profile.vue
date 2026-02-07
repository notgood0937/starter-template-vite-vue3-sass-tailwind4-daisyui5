<template>
  <div class="drawer lg:drawer-open">
    <input id="my-drawer-3" type="checkbox" class="drawer-toggle" />

    <!-- Main content -->
    <div class="drawer-content flex flex-col p-6">
      <label for="my-drawer-3" class="btn drawer-button lg:hidden mb-4">
        Open Menu
      </label>
      <router-view />
    </div>

    <!-- Sidebar -->
    <div class="drawer-side border-r border-base-300">
      <label for="my-drawer-3" class="drawer-overlay"></label>
      <div class="menu bg-base-100 min-h-full w-65 p-6 flex flex-col gap-8">
        <!-- SUBSCRIBE -->
        <div>
          <h3 class="text-xs font-semibold text-gray-400 uppercase mb-2">
            Subscribe
          </h3>
          <ul class="space-y-1">
            <li>
              <SidebarItem
                icon="BadgeCheck"
                label="My Subscription"
                :to="{ name: 'subscription-list' }"
              />
            </li>
            <li>
              <SidebarItem
                icon="ShoppingCart"
                label="Purchase Subscription"
                :to="{ name: 'subscription-buy' }"
              />
            </li>
          </ul>
        </div>

        <!-- BILLING -->
        <div>
          <h3 class="text-xs font-semibold text-gray-400 uppercase mb-2">
            Billing
          </h3>
          <ul class="space-y-1">
            <li>
              <SidebarItem
                icon="List"
                label="My Orders"
                :to="{ name: 'orders' }"
              />
            </li>
            <li>
              <SidebarItem
                icon="UserPlus"
                label="My Invitation"
                :to="{ name: 'invite' }"
              />
            </li>
          </ul>
        </div>

        <!-- ACCOUNT -->
        <div>
          <h3 class="text-xs font-semibold text-gray-400 uppercase mb-2">
            Account
          </h3>
          <ul class="space-y-1">
            <li>
              <SidebarItem
                icon="User"
                label="User Center"
                :to="{ name: 'user-center' }"
              />
            </li>
            <li>
              <SidebarItem
                icon="Ticket"
                label="My Tickets"
                :to="{ name: 'ticket' }"
              />
            </li>
            <!-- <li>
              <SidebarItem
                icon="BarChart3"
                label="Transfer Data"
                tab="data"
                :activeTab="activeTab"
                @click="activeTab = 'data'"
              />
            </li> -->
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import SidebarItem from "@/components/Home/SidebarItem.vue";

const activeTab = ref("list");

const subscriptions = ref([
  { name: "Premium Membership", active: true, expireAt: "2025-12-01" },
  { name: "Cloud Storage Add-on", active: false, expireAt: "2024-10-15" },
]);

const plans = ref([
  { name: "Basic Plan", price: "$9.9", desc: "100 requests per month" },
  { name: "Pro Plan", price: "$29.9", desc: "1,000 requests per month" },
  {
    name: "Enterprise Plan",
    price: "$99.9",
    desc: "Unlimited + Priority Support",
  },
]);

function subscribe(plan) {
  alert(`You have successfully subscribed to ${plan.name}!`);
}

function cancelSubscription(index) {
  const name = subscriptions.value[index].name;
  if (confirm(`Are you sure you want to cancel ${name}?`)) {
    subscriptions.value[index].active = false;
  }
}
</script>
