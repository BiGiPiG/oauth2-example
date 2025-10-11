import { createWebHistory, createRouter } from 'vue-router'

import MainView from './components/MainView.vue'
import LoginView from './components/LoginView.vue'

const routes = [
    { path: '/login', component: LoginView },
    { path: '/main', component: MainView, meta: { requiresAuth: true }}

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach(async (to, from, next) => {
    if (to.meta.requiresAuth) {
        try {
            const response = await fetch('http://localhost:9001/api/user', {
                credentials: 'include'
            })

            if (response.ok) {
                next()
            } else {
                next('/login')
            }
        } catch (error) {
            next('/login')
        }
    } else {
        next()
    }
})

export default router