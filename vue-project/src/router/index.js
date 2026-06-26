import Home from '@/views/Home.vue'
import JobsView from '@/views/JobsView.vue'
import { createRouter, createWebHistory } from 'vue-router'

// const routes = [{ path: '/', component: Home }]

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/jobs', component: JobsView },
  ],
})

export default router
