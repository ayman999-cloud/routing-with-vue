import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import ProductView from '@/views/ProductView.vue'
import Status404View from '@/views/Status404View.vue'
import LoginView from '@/views/LoginView.vue'
import AdminView from '@/views/AdminView.vue'
import AccessDenied from '@/views/AccessDenied.vue'

let isLoggedIn = false

function makeLogin() {
  isLoggedIn = true
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: HomeView,
    },
    {
      path: '/about',
      component: AboutView,
      props: {
        name: 'CoLTD',
      },
    },
    {
      path: '/product/:id',
      name: 'product',
      component: ProductView,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: Status404View,
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/admin',
      name: 'admin',
      component: AdminView,
      meta: {
        requireAuth: true,
      },
    },
    {
      path: '/access-denied',
      name: 'accessDenied',
      component: AccessDenied,
    },
  ],
})

// Global Route Guard
router.beforeEach((to, from, next) => {
  if (to.meta.requireAuth && !isLoggedIn) {
    alert('You need to authenticate')
    next({
      name: 'login',
    })
  } else {
    next()
  }
})
export { router, makeLogin }
export default router
