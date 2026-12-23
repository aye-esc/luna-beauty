import { watch } from 'vue'

export default defineNuxtPlugin(() => {
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const savedCart = localStorage.getItem('luna-cart')
  const savedFavorites = localStorage.getItem('luna-favorites')
  try {
    if (savedCart) { const value: unknown = JSON.parse(savedCart); if (Array.isArray(value)) cart.restore(value) }
    if (savedFavorites) { const value: unknown = JSON.parse(savedFavorites); if (Array.isArray(value) && value.every((item) => typeof item === 'string')) favorites.setProductIds(value) }
  } catch {
    localStorage.removeItem('luna-cart')
    localStorage.removeItem('luna-favorites')
  }
  watch(() => cart.lines, (lines) => localStorage.setItem('luna-cart', JSON.stringify(lines)), { deep: true })
  watch(() => favorites.productIds, (ids) => localStorage.setItem('luna-favorites', JSON.stringify(ids)), { deep: true })
})
