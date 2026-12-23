import type { ApiList, Product } from '~/types/catalog'

export function useProducts(path: string | Ref<string>) {
  const config = useRuntimeConfig()
  const catalog = useCatalogStore()
  const { data, pending, error, refresh } = useFetch<ApiList<Product>>(path, { baseURL: String(config.public.apiBase) })
  watch(data, (response) => { if (response) catalog.setProducts(response.data) }, { immediate: true })
  watch(pending, (value) => catalog.setLoading(value), { immediate: true })
  watch(error, (value) => { if (value) catalog.setError('Ürün verisi alınamadı.') })
  return { data, pending, error, refresh }
}
