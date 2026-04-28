<template>
  <div class="hero bg-base-200 flex-1 overflow-auto">
    <BaseFade :duration="600" :appear="true" class="hero-content flex-col">
      <div class="card bg-base-100 w-full max-w-sm shadow-xl">
        <div class="card-body gap-4">
          <h2 class="card-title text-2xl">{{ $t('auth.register') }}</h2>
          
          <div>
            <label class="label">
              <span class="label-text">{{ $t('auth.name') }}</span>
            </label>
            <input v-model="name" type="text" class="input input-bordered w-full" />
          </div>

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

          <BaseButton 
            :label="$t('auth.submit')" 
            theme="primary" 
            @click="handleRegister"
            class="w-full"
          />

          <p class="text-center">
            {{ $t('auth.haveAccount') }}
            <RouterLink to="/login" class="link link-primary">{{ $t('auth.login') }}</RouterLink>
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

const name = ref('')
const email = ref('')
const password = ref('')

const handleRegister = () => {
  authStore.register({
    name: name.value,
    email: email.value,
    password: password.value
  })
  router.push('/login')
}
</script>