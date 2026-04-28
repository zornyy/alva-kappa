<!-- src/views/StorePage.vue -->
<template>
  <div class="container mx-auto p-4 flex-1">
    <BaseFade :duration="600" :appear="true">
      <div>
        <h1 class="text-3xl font-bold mb-8">{{ $t('cart.title') }}</h1>
        
        <div v-if="cartItems.length === 0" class="alert">
          <span>{{ $t('cart.empty') }}</span>
          <RouterLink to="/" class="btn btn-sm btn-primary">Continue Shopping</RouterLink>
        </div>

        <div v-else class="grid lg:grid-cols-3 gap-8">
          <div class="lg:col-span-2">
            <div v-for="item in cartItems" :key="item.id" class="card bg-base-100 shadow-md mb-4">
              <div class="card-body">
                <div class="flex justify-between items-start">
                  <div>
                    <h2 class="card-title">{{ item.name }}</h2>
                    <p class="text-sm opacity-70">{{ item.description }}</p>
                  </div>
                  <button @click="removeItem(item.id)" class="btn btn-ghost btn-sm">✕</button>
                </div>
                
                <div class="flex justify-between items-center mt-4">
                  <div class="flex gap-2">
                    <button @click="updateQuantity(item.id, item.quantity - 1)" class="btn btn-sm btn-outline">-</button>
                    <input v-model.number="item.quantity" type="number" class="input input-bordered w-16 text-center" @change="updateQuantity(item.id, item.quantity)" />
                    <button @click="updateQuantity(item.id, item.quantity + 1)" class="btn btn-sm btn-outline">+</button>
                  </div>
                  <span class="font-bold">{{ (item.price * item.quantity).toFixed(2) }} €</span>
                </div>
              </div>
            </div>
          </div>

          <div class="card bg-base-100 shadow-md h-fit">
            <div class="card-body">
              <h2 class="card-title">{{ $t('cart.total') }}</h2>
              <div class="divider"></div>
              <div class="flex justify-between mb-4">
                <span>Subtotal:</span>
                <span>{{ cartTotal.toFixed(2) }} €</span>
              </div>
              <button class="btn btn-primary w-full">{{ $t('cart.checkout') }}</button>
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
import { storeToRefs } from 'pinia'
import { useCartStore } from '../store/cart'

const BaseFade = defineAsyncComponent(() => import('../components/BaseFade.vue'))

const cartStore = useCartStore()
const { cartItems, cartTotal } = storeToRefs(cartStore)

const removeItem = (id) => cartStore.removeItem(id)
const updateQuantity = (id, qty) => {
  if (qty > 0) {
    cartStore.updateQuantity(id, qty)
  }
}
</script>