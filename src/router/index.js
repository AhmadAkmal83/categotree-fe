import { createRouter, createWebHistory } from 'vue-router'
import Index from '@/pages/index.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Index,
      meta: {
        titleKey: 'system.nav.home',
      },
    },
    {
      path: '/health',
      component: () => import('@/pages/health.vue'),
      meta: {
        titleKey: 'system.nav.health',
      },
    },
  ],
})

export default router
