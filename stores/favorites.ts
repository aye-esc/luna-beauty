import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({ productIds: [] as string[] }),
  getters: { count: (state) => state.productIds.length },
  actions: {
    toggle(id: string) {
      this.productIds = this.productIds.includes(id) ? this.productIds.filter((value) => value !== id) : [...this.productIds, id]
    },
    setProductIds(ids: string[]) { this.productIds = [...new Set(ids)] }
  }
})
