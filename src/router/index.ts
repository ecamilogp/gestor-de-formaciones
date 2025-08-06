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
      path: '/Create-team',
      name: 'createTeam',
      component: () => import('@/views/CreateTeam.vue'),
    },
    {
      path: '/Team-formations',
      name: 'formations',
      component: () => import('@/views/Formations.vue'),
    },
    {
      path: '/Create-players',
      name: 'CreatePlayers',
      component: () => import('@/views/CreatePlayer.vue'),
    },
    {
      path: '/:team/:id',
      name: 'PlayersDetails',
      component: () => import('@/views/PlayersDetails.vue'),
      props: true,
    },
  ],
})

export default router
