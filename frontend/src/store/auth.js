// src/store/auth.js
import { defineStore } from 'pinia'
import StoreTypes from './types'

export const useAuthStore = defineStore(StoreTypes.AUTH, {
  state: () => ({
    user: null,
    isAuthenticated: false,
    users: [
      {
        id: 1,
        email: 'demo@example.com',
        name: 'Demo User',
        password: 'demo123'
      },
      {
        id: 2,
        email: 'test@example.com',
        name: 'Test User',
        password: 'test123'
      }
    ]
  }),
  
  getters: {
    currentUser: (state) => state.user,
    loggedStatus: (state) => state.isAuthenticated
  },
  
  actions: {
    register(userData) {
      const newUser = {
        id: Date.now(),
        email: userData.email,
        name: userData.name,
        password: userData.password
      }
      this.users.push(newUser)
      localStorage.setItem('users', JSON.stringify(this.users))
      return newUser
    },
    
    login(email, password) {
      const user = this.users.find(u => u.email === email && u.password === password)
      if (user) {
        this.user = { id: user.id, email: user.email, name: user.name }
        this.isAuthenticated = true 
        localStorage.setItem('currentUser', JSON.stringify(this.user))
        localStorage.setItem('users', JSON.stringify(this.users))
        return { success: true }
      }
      return { success: false, error: 'Email or password incorrect' }
    },
    
    logout() {
      this.user = null
      this.isAuthenticated = false
      localStorage.removeItem('currentUser')
    },
    
    loadFromStorage() {
      const storedUsers = localStorage.getItem('users')
      const storedUser = localStorage.getItem('currentUser')
      
      if (storedUsers) this.users = JSON.parse(storedUsers)
      if (storedUser) {
        this.user = JSON.parse(storedUser)
        this.isAuthenticated = true
      }
    },

    // Auto-login pour la démo
    autoLoginDemo() {
      const demoUser = this.users[0]
      if (demoUser) {
        this.user = { id: demoUser.id, email: demoUser.email, name: demoUser.name }
        this.isAuthenticated = true
        localStorage.setItem('currentUser', JSON.stringify(this.user))
      }
    }
  }
})