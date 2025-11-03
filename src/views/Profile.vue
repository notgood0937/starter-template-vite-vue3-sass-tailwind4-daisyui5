<template>
  <div class="drawer lg:drawer-open">
    <input id="my-drawer-3" type="checkbox" class="drawer-toggle" />

    <!-- Main content -->
    <div class="drawer-content flex flex-col p-6">
      <label for="my-drawer-3" class="btn drawer-button lg:hidden mb-4">
        Open Menu
      </label>

      <!-- Content area -->
      <div v-if="activeTab === 'list'">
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

      <div v-else-if="activeTab === 'buy'">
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

      <div v-else>
        <h2 class="text-2xl font-bold">Content for {{ activeTab }}</h2>
      </div>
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
                tab="list"
                :activeTab="activeTab"
                @click="activeTab = 'list'"
              />
            </li>
            <li>
              <SidebarItem
                icon="ShoppingCart"
                label="Purchase Subscription"
                tab="buy"
                :activeTab="activeTab"
                @click="activeTab = 'buy'"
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
                tab="orders"
                :activeTab="activeTab"
                @click="activeTab = 'orders'"
              />
            </li>
            <li>
              <SidebarItem
                icon="UserPlus"
                label="My Invitation"
                tab="invite"
                :activeTab="activeTab"
                @click="activeTab = 'invite'"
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
                tab="user"
                :activeTab="activeTab"
                @click="activeTab = 'user'"
              />
            </li>
            <li>
              <SidebarItem
                icon="Ticket"
                label="My Tickets"
                tab="ticket"
                :activeTab="activeTab"
                @click="activeTab = 'ticket'"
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
