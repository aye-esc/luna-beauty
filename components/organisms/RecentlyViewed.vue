<script setup lang="ts">
import type { ApiList, Product } from '~/types/catalog'

const catalog = useCatalogStore()
const config = useRuntimeConfig()
const products = ref<Product[]>([])
const pending = ref(false)
const error = ref(false)
const mounted = ref(false)
let requestVersion = 0
onMounted(() => { mounted.value = true })

watch(() => [...catalog.recentProductIds], async (ids) => {
  const version = ++requestVersion
  products.value = []
  error.value = false
  if (!ids.length) { products.value = []; pending.value = false; return }
  pending.value = true
  error.value = false
  try {
    const response = await $fetch<ApiList<Product>>('/products', {
      baseURL: String(config.public.apiBase),
      query: { ids: ids.join(','), limit: ids.length }
    })
    if (version !== requestVersion) return
    const byId = new Map(response.data.map((product) => [product.id, product]))
    products.value = ids.map((id) => byId.get(id)).filter((product): product is Product => Boolean(product))
  } catch {
    if (version === requestVersion) error.value = true
  } finally {
    if (version === requestVersion) pending.value = false
  }
}, { immediate: true })
</script>

<template>
  <section v-if="mounted && catalog.recentProductIds.length" class="content-section recently-viewed">
    <UiSectionTitle title="Son görüntülediklerin" subtitle="Kaldığın yerden ürünlere dön." />
    <ProductGrid :products="products" :loading="pending" :error="error" empty-title="Görüntülenen ürün bulunamadı" />
  </section>
</template>
