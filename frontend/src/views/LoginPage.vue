<template>
  <div class="hero bg-base-200 flex-1 overflow-auto">
    <BaseFade :duration="600" :appear="true" class="hero-content flex-col">
      <div class="card bg-base-100 w-full max-w-sm shadow-xl">
        <div class="card-body gap-4">
          <h2 class="card-title text-2xl">{{ $t('auth.login') }}</h2>
          
          <div>
            <label class="label">
              <span class="label-text">{{ $t('auth.email') }}</span>
            </label>
            <input v-model="email" type="email" class="input input-bordered w-full" />
          </div>

          <div>
            <label class="label">
              <span class="label-text">{{ $t('auth.password') }}</span>
            </label>
            <input v-model="password" type="password" class="input input-bordered w-full" />
          </div>

          <div v-if="error" class="alert alert-error">
            <span>{{ error }}</span>
          </div>

          <BaseButton 
            :label="$t('auth.submit')" 
            theme="primary" 
            @click="handleLogin"
            class="w-full"
          />

          <p class="text-center">
            {{ $t('auth.noAccount') }}
            <RouterLink to="/register" class="link link-primary">{{ $t('auth.register') }}</RouterLink>
          </p>
        </div>
      </div>
    </BaseFade>
  </div>
</template>

<script setup>
import { ref, defineAsyncComponent } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const BaseFade = defineAsyncComponent(() => import('../components/BaseFade.vue'))
const BaseButton = defineAsyncComponent(() => import('../components/BaseButton.vue'))
const RouterLink = defineAsyncComponent(() => import('vue-router').then(m => ({ default: m.RouterLink })))

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')

const handleLogin = () => {
  error.value = ''
  const result = authStore.login(email.value, password.value)
  if (result.success) {
    router.push('/')
  } else {
    error.value = result.error
  }
}
</script>