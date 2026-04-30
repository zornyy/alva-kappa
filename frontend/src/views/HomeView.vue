<!-- src/views/HomeView.vue -->
<template>
  <div class="bg-base-200 flex-1 overflow-auto">
    <BaseFade :duration="600" :appear="true">
      <div class="hero min-h-screen bg-gradient-to-br from-primary to-secondary">
        <div class="hero-content text-center text-primary-content">
          <div class="max-w-2xl">
            <h1 class="mb-5 text-5xl font-bold">Welcome to VibeVue</h1>
            <p class="mb-5 text-xl">A modern Vue 3 e-commerce template with all the tools you need</p>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 mt-12">
              <div class="card bg-base-100 shadow-xl text-base-content">
                <div class="card-body items-center text-center">
                  <div class="text-4xl mb-2">🛍️</div>
                  <h3 class="card-title">Shopping Cart</h3>
                  <p>Easy and intuitive cart management</p>
                </div>
              </div>

              <div class="card bg-base-100 shadow-xl text-base-content">
                <div class="card-body items-center text-center">
                  <div class="text-4xl mb-2">🌍</div>
                  <h3 class="card-title">Multi-language</h3>
                  <p>Supported with vue-i18n</p>
                </div>
              </div>

              <div class="card bg-base-100 shadow-xl text-base-content">
                <div class="card-body items-center text-center">
                  <div class="text-4xl mb-2">⚡</div>
                  <h3 class="card-title">Fast & Modern</h3>
                  <p>Built with Vue 3 & Vite</p>
                </div>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <RouterLink to="/store" class="btn btn-lg btn-base-100">
                Start Shopping
              </RouterLink>
              <RouterLink to="/about" class="btn btn-lg btn-outline btn-base-100">
                Learn More
              </RouterLink>
            </div>

            <div class="mt-12">
              <h2 class="text-3xl font-bold mb-6">Demo Credentials</h2>
              <div class="bg-base-100 p-4 rounded-lg text-base-content inline-block">
                <p><strong>Email:</strong> demo@example.com</p>
                <p><strong>Password:</strong> demo123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BaseFade>
  </div>
</template>

<script setup>
  import { defineAsyncComponent } from 'vue'
  import { RouterLink } from 'vue-router'

  const BaseFade = defineAsyncComponent(() => import('../components/BaseFade.vue'))
</script>