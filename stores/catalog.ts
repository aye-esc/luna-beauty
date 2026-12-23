import { defineStore } from 'pinia'
import type { CatalogBrand, CatalogCategory, Product } from '~/types/catalog'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({ products: [] as Product[], categories: [] as CatalogCategory[], brands: [] as CatalogBrand[], loading: false, error: '' }),
  actions: {
    setProducts(products: Product[]) { this.products = products; this.error = '' },
    setCategories(categories: CatalogCategory[]) { this.categories = categories },
    setBrands(brands: CatalogBrand[]) { this.brands = brands },
    setLoading(value: boolean) { this.loading = value },
    setError(message: string) { this.error = message }
  }
})
