import { defineStore } from 'pinia'
import type { CartItem, Product } from '~/types/catalog'
export type CartLine = CartItem

export const useCartStore = defineStore('cart', {
  state: () => ({ lines: [] as CartLine[] }),
  getters: {
    itemCount: (state) => state.lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: (state) => state.lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0)
  },
  actions: {
    add(product: Product) {
      const line = this.lines.find((item) => item.product.id === product.id)
      if (line) line.quantity += 1
      else this.lines.push({ product, quantity: 1 })
    },
    setQuantity(id: string, quantity: number) {
      const line = this.lines.find((item) => item.product.id === id)
      if (!line) return
      if (quantity < 1) this.remove(id)
      else line.quantity = Math.min(quantity, 99)
    },
    remove(id: string) {
      this.lines = this.lines.filter((item) => item.product.id !== id)
    },
    clear() {
      this.lines = []
    },
    restore(lines: CartLine[]) { this.lines = lines }
  }
})
