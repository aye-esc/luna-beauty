import type { ApiList, ApiProduct, CatalogBrand, CatalogCategory, Product } from '~/types/catalog'

export function useCatalog() {
  const config = useRuntimeConfig()
  const baseURL = String(config.public.apiBase)

  function products(path = '/products') {
    return useFetch<ApiList<Product>>(path, { baseURL })
  }

  function featured() {
    return useFetch<ApiList<Product>>('/featured', { baseURL })
  }

  function categories() {
    return useFetch<ApiList<CatalogCategory>>('/categories', { baseURL })
  }

  function brands() {
    return useFetch<ApiList<CatalogBrand>>('/brands', { baseURL })
  }

  function product(id: string) {
    return useFetch<ApiProduct>(`/products/${encodeURIComponent(id)}`, { baseURL })
  }

  function search(term: string) {
    return useFetch<ApiList<Product>>('/search', { baseURL, query: { q: term } })
  }

  return { products, featured, categories, brands, product, search }
}
