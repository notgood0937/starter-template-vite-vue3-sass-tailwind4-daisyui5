<script setup>
import { ref } from "vue";

// 邀请码与奖励数据（模拟）
const invitationCode = ref("7UY520");
const invitationLink = ref("https://127.0.0.1/invite/7UY520");
const creditsEarned = ref(0);
const totalInvitations = ref(0);
const inviteDetails = ref([
  { id: "1", user: "user1", name: "Plan1", amount: "29", dividends: "2.9" },
  { id: "2", user: "user2", name: "Plan2", amount: "99", dividends: "9.9" },
]);
// 复制邀请链接
const copyLink = () => {
  navigator.clipboard.writeText(invitationLink.value);
  alert("Invitation link copied!");
};
</script>

<template>
  <div>
    <!-- 标题 -->
    <h2 class="text-2xl font-bold mb-2">Invite friends</h2>
    <p class="text-sm text-base-content/70 mb-4">
      Invite friends to sign up, and you both get 1,000 credits each.
    </p>

    <!-- 邀请码卡片 -->
    <div class="card bg-base-200 shadow-sm mb-4">
      <div class="card-body">
        <div class="mt-3 flex items-center gap-4">
          <input
            type="text"
            :value="invitationLink"
            readonly
            class="input input-bordered"
          />
          <button class="btn btn-outline" @click="copyLink">Copy</button>
          <div
            class="bg-base-200 p-4 rounded-lg flex justify-between items-center w-full"
          >
            <div class="text-center flex-1">
              <p class="text-sm text-base-content/70">Credits earned</p>
              <p class="text-xl font-bold">{{ creditsEarned }}</p>
            </div>
            <div class="divider divider-horizontal"></div>
            <div class="text-center flex-1">
              <p class="text-sm text-base-content/70">Total invitations</p>
              <p class="text-xl font-bold">{{ totalInvitations }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 邀请奖励统计 -->
    <div class="overflow-x-auto w-full">
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>user</th>
            <th>name</th>
            <th>amounte</th>
            <th>dividends</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(sub, index) in inviteDetails" :key="index">
            <td>{{ sub.id }}</td>
            <td>{{ sub.user }}</td>
            <td>
              {{ sub.name }}
            </td>
            <td>{{ sub.amount }}</td>
            <td>{{ sub.dividends }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.divider-horizontal {
  height: 40px;
}
</style>
