<!-- src/components/NavBar.vue -->
<template>
  <div class="navbar bg-base-100 shadow-md sticky top-0 z-50">
    <!-- Menu hamburger gauche -->
    <div class="navbar-start">
      <div class="dropdown">
        <div tabindex="0" role="button" class="btn btn-ghost btn-circle">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" />
          </svg>
        </div>
        <ul tabindex="0" class="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
          <li><RouterLink to="/">{{ $t('nav.main') }}</RouterLink></li>
          <li><RouterLink to="/about">{{ $t('nav.second') }}</RouterLink></li>
          <li><RouterLink to="/store">{{ $t('nav.store') }}</RouterLink></li>
        </ul>
      </div>
    </div>

    <!-- Logo centre -->
    <div class="navbar-center">
      <RouterLink to="/" class="btn btn-ghost text-xl font-bold">VibeVue</RouterLink>
    </div>

    <!-- Menu droite -->
    <div class="navbar-end gap-2">
      <!-- Badge panier -->
      <RouterLink to="/store" class="btn btn-ghost btn-circle indicator">
        <span v-if="cartCount > 0" class="indicator-item badge badge-primary">{{ cartCount }}</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </RouterLink>

      <!-- Theme toggle -->
      <ThemeToggle />

      <!-- Language switch -->
      <SwitchLanguage />

      <!-- Profile dropdown -->
      <div v-if="isAuthenticated" class="dropdown dropdown-end">
        <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
          <div class="w-10 rounded-full bg-primary text-primary-content flex items-center justify-center">
            <span class="text-lg font-bold">{{ userInitial }}</span>
          </div>
        </div>
        <ul tabindex="0" class="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
          <li class="menu-title">
            <span>{{ currentUser?.name }}</span>
          </li>
          <li><span class="text-xs opacity-70">{{ currentUser?.email }}</span></li>
          <li class="divider m-0"></li>
          <li><a>{{ $t('profile.settings') }}</a></li>
          <li><a @click="handleLogout">{{ $t('profile.logout') }}</a></li>
        </ul>
      </div>

      <!-- Login button si pas authentifié -->
      <RouterLink v-else to="/login" class="btn btn-primary btn-sm">
        {{ $t('auth.login') }}
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '../store/auth'
import { useCartStore } from '../store/cart'

const ThemeToggle = defineAsyncComponent(() => import('./ThemeToggle.vue'))
const SwitchLanguage = defineAsyncComponent(() => import('./SwitchLanguage.vue'))

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const { currentUser, isAuthenticated } = storeToRefs(authStore)
const { cartCount } = storeToRefs(cartStore)

const userInitial = computed(() => {
  return currentUser.value?.name?.charAt(0).toUpperCase() || '?'
})

const handleLogout = () => {
  authStore.logout()
  router.push('/')
}
</script>

<style scoped>
.navbar {
  animation: slideDown 0.3s ease-in-out;
}

@keyframes slideDown {
  from {
    transform: translateY(-100%);
  }
  to {
    transform: translateY(0);
  }
}
</style>