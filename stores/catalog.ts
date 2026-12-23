import { defineStore } from 'pinia'
import type { CatalogBrand, CatalogCategory, Product } from '~/types/catalog'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({ products: [] as Product[], categories: [] as CatalogCategory[], brands: [] as CatalogBrand[], recentProductIds: [] as string[], loading: false, error: '' }),
  actions: {
    setProducts(products: Product[]) { this.products = products; this.error = '' },
    setCategories(categories: CatalogCategory[]) { this.categories = categories },
    setBrands(brands: CatalogBrand[]) { this.brands = brands },
    setLoading(value: boolean) { this.loading = value },
    setError(message: string) { this.error = message },
    setRecentProductIds(ids: string[]) { this.recentProductIds = [...new Set(ids)].slice(0, 8) },
    recordViewed(id: string) { this.setRecentProductIds([id, ...this.recentProductIds.filter((item) => item !== id)]) }
  }
})
