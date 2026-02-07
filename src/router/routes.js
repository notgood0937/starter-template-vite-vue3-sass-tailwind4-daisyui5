import HomeView from "@/views/HomeView.vue";

export default [
  {
    path: "/",
    name: "home",
    component: HomeView,
    meta: { title: "Home" },
  },
  {
    path: "/plans",
    name: "componentsPreview",
    // Lazy-loaded route
    component: () => import("@/views/PlanView.vue"),
    meta: { title: "Components Preview" },
  },
  {
    path: "/download",
    name: "downloadPage",
    // Lazy-loaded route
    component: () => import("@/views/Download.vue"),
    meta: { title: "Download Page" },
  },
  {
    path: "/login",
    name: "login",
    // Lazy-loaded route
    component: () => import("@/views/Login.vue"),
    meta: { title: "Login Page" },
  },
  {
    path: "/register",
    name: "register",
    // Lazy-loaded route
    component: () => import("@/views/Register.vue"),
    meta: { title: "Register Page" },
  },
  {
    path: "/profile",
    name: "profile",
    component: () => import("@/views/Profile.vue"),
    meta: { title: "Profile Page" },
    children: [
      {
        path: "",
        redirect: { name: "subscription-list" }, // 默认显示我的订阅
      },
      {
        path: "subscriptions",
        name: "subscription-list",
        component: () => import("@/views/profile/SubscriptionList.vue"),
        meta: { title: "My Subscriptions" },
      },
      {
        path: "buy",
        name: "subscription-buy",
        component: () => import("@/views/profile/SubscriptionBuy.vue"),
        meta: { title: "Buy Subscription" },
      },
      {
        path: "orders",
        name: "orders",
        component: () => import("@/views/profile/Orders.vue"),
        meta: { title: "My Orders" },
      },
      {
        path: "invite",
        name: "invite",
        component: () => import("@/views/profile/Invite.vue"),
        meta: { title: "My Invitation" },
      },
      {
        path: "user",
        name: "user-center",
        component: () => import("@/views/profile/UserCenter.vue"),
        meta: { title: "User Center" },
      },
      {
        path: "tickets",
        name: "ticket",
        component: () => import("@/views/profile/Tickets.vue"),
        meta: { title: "My Tickets" },
      },
    ],
  },
  {
    path: "/pay",
    name: "cryptoPayment",
    // Lazy-loaded route
    component: () => import("@/views/pay/CryptoPayment.vue"),
    meta: { title: "Pay Page" },
  },
  {
    // 404 fallback
    path: "/:pathMatch(.*)*",
    name: "notFound",
    component: () => import("@/views/NotFoundView.vue"),
    meta: { title: "404 Not Found" },
  },
];
