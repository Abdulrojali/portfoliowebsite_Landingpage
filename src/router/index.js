import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: ()=> import('@/views/home.vue'),
    },
    {
      path:'/detailCourse/:id',
      name:'detailProject',
      component:()=>import('@/views/detailProject.vue')
    }
  ],
})

export default router
