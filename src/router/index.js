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
      path: '/lobby/:id',
      name: 'LobbyView',
      component: () => import('../views/LobbyView.vue')
    },
    {
      path: '/create/',
      name: 'CreateView',
      component: () => import('../views/CreateView.vue')
    },
    {
      path: '/result/:id',
      name: 'ResultView',
      component: () => import('../views/ResultView.vue')
    },
    {
      path: '/onecard/',
      name: 'OneCardView',
      component: () => import('../components/OneCardView.vue')
    },
    {
      path: '/programcard/',
      name: 'ProgramCardView',
      component: () => import('../views/ProgramCardView.vue')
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
      name: 'ProgramOverviewMall',
      component: () => import('../components/ProgramOverviewMall.vue')
    },

    {
      path: '/searchview/',
      name: 'SearchView',
      component: () => import('../views/ProgramOverviewView1.vue')
    }
  ]
})

export default router
