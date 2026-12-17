import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import App from "./frame/Frame.vue";
import HomeView from "./desk/visitors/start.vue";
import CategoriesView from "./desk/visitors/collection.vue";
import BookingCreateView from "./desk/visitors/request.vue";
import BookingView from "./desk/visitors/receipt.vue";
import LoginView from "./desk/staff/access.vue";
import ManageView from "./desk/staff/overview.vue";
import AddManagerView from "./desk/staff/member.vue";
import AddPriceView from "./desk/staff/tariff.vue";
import CategoryView from "./desk/visitors/card.vue";
import NotFoundView from "./desk/shared/missing.vue";
import { hasSession } from "./bridge/session.js";
import "./theme/base.css";

const routes = [
  { path: "/", component: HomeView },
  { path: "/categories", component: CategoriesView },
  { path: "/category/:id", component: CategoryView },
  { path: "/add-booking", component: BookingCreateView },
  { path: "/booking/:code?", name: "booking", component: BookingView },
  { path: "/login", component: LoginView },
  { path: "/manage", component: ManageView, meta: { requiresAuth: true } },
  {
    path: "/add-manager",
    component: AddManagerView,
    meta: { requiresAuth: true },
  },
  { path: "/add-price", component: AddPriceView, meta: { requiresAuth: true } },
  { path: "/:pathMatch(.*)*", component: NotFoundView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !hasSession()) return "/login";
  if (to.path === "/login" && hasSession()) return "/manage";
});

createApp(App).use(router).mount("#app");
