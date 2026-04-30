// src/store/cart.js
import { defineStore } from 'pinia'
import StoreTypes from './types'

export const useCartStore = defineStore(StoreTypes.CART, {
  state: () => ({
    items: []
  }),
  
  getters: {
    cartItems: (state) => state.items,
    cartCount: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
    cartTotal: (state) => state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  },
  
  actions: {
    addItem(product) {
      const existing = this.items.find(item => item.id === product.id)
      if (existing) {
        existing.quantity += product.quantity || 1
      } else {
        this.items.push({ ...product, quantity: product.quantity || 1 })
      }
      this.saveCart()
    },
    
    removeItem(productId) {
      this.items = this.items.filter(item => item.id !== productId)
      this.saveCart()
    },
    
    updateQuantity(productId, quantity) {
      const item = this.items.find(item => item.id === productId)
      if (item) {
        item.quantity = quantity
        if (quantity <= 0) this.removeItem(productId)
        this.saveCart()
      }
    },
    
    clearCart() {
      this.items = []
      localStorage.removeItem('cart')
    },
    
    saveCart() {
      localStorage.setItem('cart', JSON.stringify(this.items))
    },
    
    loadCart() {
      const saved = localStorage.getItem('cart')
      if (saved) this.items = JSON.parse(saved)
    }
  }
})