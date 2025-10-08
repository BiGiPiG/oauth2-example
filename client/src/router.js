import { createWebHistory, createRouter } from 'vue-router'

import MainView from './components/MainView.vue'
import LoginView from './components/LoginView.vue'

const routes = [
    { path: '/login', component: LoginView },
    { path: '/main', component: MainView }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router