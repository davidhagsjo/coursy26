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
      path: '/programcard/',
      name: 'ProgramCardView',
      component: () => import('../views/ProgramCardView.vue')
<<<<<<< HEAD
=======
    },
    {
      path: '/chatwindow/',
      name: 'ChatWindowView',
      component: () => import('../views/ChatWindowView.vue')
    },
    {
      path: "/program/:id",
      name: "ProgramView",
      component: () => import('../views/ProgramView.vue')
    },

    {
    path: '/programs/',
    name: 'ProgramOverviewView',
    component: () => import('../views/ProgramOverviewView.vue')
>>>>>>> 89982a4fad8635b4ce2b7c145f925ab32bef2147
    }
  ]
})

export default router
