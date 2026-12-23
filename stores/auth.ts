import { defineStore } from 'pinia'
import type { User } from '~/types/catalog'

export const useAuthStore = defineStore('auth', {
  state: () => ({ user: null as User | null, ready: false }),
  getters: { isAuthenticated: (state) => state.user !== null },
  actions: {
    setUser(user: User | null) { this.user = user; this.ready = true },
    setReady() { this.ready = true },
    clearUser() { this.user = null; this.ready = true }
  }
})
