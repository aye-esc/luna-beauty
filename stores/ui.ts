import { defineStore } from 'pinia'

export interface ToastMessage { id: number; text: string; tone: 'success' | 'error' | 'info' }

export const useUiStore = defineStore('ui', {
  state: () => ({ mobileMenuOpen: false, cartDrawerOpen: false, filterDrawerOpen: false, quickViewProductId: '', toasts: [] as ToastMessage[] }),
  actions: {
    toggleMobileMenu() { this.mobileMenuOpen = !this.mobileMenuOpen },
    closePanels() { this.mobileMenuOpen = false; this.cartDrawerOpen = false; this.filterDrawerOpen = false; this.quickViewProductId = '' },
    toast(text: string, tone: ToastMessage['tone'] = 'info') {
      const id = Date.now() + Math.floor(Math.random() * 1000)
      this.toasts.push({ id, text, tone })
      setTimeout(() => this.dismissToast(id), 3200)
    },
    dismissToast(id: number) { this.toasts = this.toasts.filter((toast) => toast.id !== id) }
  }
})
