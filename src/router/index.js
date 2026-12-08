import { createRouter, createWebHistory } from 'vue-router'
import StartView from '../views/StartView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Start',
      component: StartView
    },
      {
      path: '/poll/:id',
      name: 'PollView',
      component: () => import('../views/PollView.vue')
    },
    {
      path: '/lobby/',
      name: 'LobbyView',
      component: () => import('../views/LobbyView.vue')
    },
    {
      path: '/adminChat/',
      name: 'ChatAdminView',
      component: () => import('../views/ChatAdminView.vue')
    },
    {
      path: '/result/:id',
      name: 'ResultView',
      component: () => import('../views/ResultView.vue')
    },
    {
      path: '/onecard/',
      name: 'OneCardView',
      component: () => import('../views/OneCardView.vue')
    },
    {
      path: '/chatwindow/',
      name: 'ChatWindowView',
      component: () => import('../views/ChatWindowView.vue')
    }
  ]
})

export default router
