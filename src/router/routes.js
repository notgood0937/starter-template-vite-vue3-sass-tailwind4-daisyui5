import HomeView from "@/views/HomeView.vue";

export default [
  {
    path: "/",
    name: "home",
    component: HomeView,
    meta: { title: "Home" },
  },
  {
    path: "/preview",
    name: "componentsPreview",
    // Lazy-loaded route
    component: () => import("@/views/PreviewView.vue"),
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
    // Lazy-loaded route
    component: () => import("@/views/Profile.vue"),
    meta: { title: "Profile Page" },
  },
  {
    // 404 fallback
    path: "/:pathMatch(.*)*",
    name: "notFound",
    component: () => import("@/views/NotFoundView.vue"),
    meta: { title: "404 Not Found" },
  },
];
