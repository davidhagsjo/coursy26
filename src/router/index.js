import { createRouter, createWebHistory } from 'vue-router'
import StartView from '../views/StartView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
        return { top: 0 };
    },
    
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
    },

    {
      path: "/program/:id",
      name: "ProgramView",
      component: () => import('../views/ProgramView.vue')
    },

    {
      path: '/programs/',
      name: 'ProgramListView',
      component: () => import('../views/ProgramListView.vue')
    },

    {
      path: '/diagram/:id',
      name: 'DiagramView',
      component: () => import('../components/DiagramView.vue')
    },

    {
      path: '/diagramtest/:id',
      name: 'Testdiagram',
      component: () => import('../components/DiagramCleanup.vue')
    }

  ]
})

export default router
