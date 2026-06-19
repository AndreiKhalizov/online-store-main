import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/catalog',
      name: 'catalog',
      component: () => import('../views/Catalog.vue'),
    },
    {
      path: '/home',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/account',
      name: 'account',
      component: () => import('../views/Personal Account.vue'),
    },
  ],
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: '/online-store-main/' // 👈 Добавьте эту строку
})