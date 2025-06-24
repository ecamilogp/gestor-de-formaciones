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
      path: '/team-formations ',
      name: 'formations',
      component: () => import('@/views/Formations.vue'),
    },
  ],
})

export default router
