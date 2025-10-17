import { createRouter, createWebHistory } from 'vue-router'
const HomeView = () => import('../views/HomeView.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/loader',
      name: 'loader',
      component: () => import('../views/LoaderView.vue'),
    },
    {
      path: '/lista',
      name: 'lista',
      component: () => import('../views/ListView.vue'),
    }
  ],
})

export default router
