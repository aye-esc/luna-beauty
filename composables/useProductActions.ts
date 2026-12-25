import type { Product } from '~/types/catalog'

export function useProductActions() {
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const ui = useUiStore()

  function isFavorite(productId: string): boolean {
    return favorites.productIds.includes(productId)
  }

  function addToCart(product: Product): void {
    cart.add(product)
    ui.toast(`${product.name} sepete eklendi.`, 'success')
  }

  function toggleFavorite(productId: string): void {
    favorites.toggle(productId)
  }

  function openQuickView(productId: string): void {
    ui.quickViewProductId = productId
  }

  return { isFavorite, addToCart, toggleFavorite, openQuickView }
}
