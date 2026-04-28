<template>
  <main class="flex flex-col h-screen">
    <NavBar />

    <LoadingSpinner v-if="isLoading" />
    <RouterView v-else />

    <FooterSection v-if="isNotFoundPageRendered" />
  </main>
</template>

<script setup>
  import { RouterView, useRoute } from 'vue-router'
  import { storeToRefs } from 'pinia'
  import { computed, defineAsyncComponent, onMounted } from 'vue'
  import { useLoadingStore } from './store/loader'
  import { useAuthStore } from './store/auth'
  import { useCartStore } from './store/cart'

  const NavBar = defineAsyncComponent(() => import('./components/NavBar.vue'))
  const FooterSection = defineAsyncComponent(() => import('./components/FooterSection.vue'))
  const LoadingSpinner = defineAsyncComponent(() => import('./components/LoadingSpinner.vue'))

  const route = useRoute()
  const loadingStore = useLoadingStore()
  const authStore = useAuthStore()
  const cartStore = useCartStore()
  const { isLoading } = storeToRefs(loadingStore)

  onMounted(() => {
    authStore.loadFromStorage()
    // Auto-login si aucun user stocké
    if (!authStore.isAuthenticated && !localStorage.getItem('currentUser')) {
      authStore.autoLoginDemo()
    }
    cartStore.loadCart()
  })

  const isNotFoundPageRendered = computed( () => {
    return !route.meta.hideLayout
  })
</script>