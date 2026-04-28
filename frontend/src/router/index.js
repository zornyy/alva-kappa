import { createRouter, createWebHistory } from 'vue-router'
import { useLoadingStore } from '../store/loader'

const router = createRouter({
  linkActiveClass: 'active-route',
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/about',
      name: 'About',
      component: () => import('../views/SecondPage.vue'),
    },
    {
      path: '/store',
      name: 'Store',
      component: () => import('../views/StorePage.vue'),
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/LoginPage.vue'),
      meta: { hideLayout: true }
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('../views/RegisterPage.vue'),
      meta: { hideLayout: true }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/PageNotFound.vue'),
      meta: { hideLayout: true }

    }

  ],
})

router.beforeEach((_to, _from) => {
  const { setLoading } = useLoadingStore()
  setLoading(true)
})

router.afterEach((_to, _from) => {
  const { setLoading } = useLoadingStore()
  setLoading(false)
})

export default router
