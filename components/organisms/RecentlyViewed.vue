<script setup lang="ts">
import type { ApiList, Product } from '~/types/catalog'

const catalog = useCatalogStore()
const config = useRuntimeConfig()
const products = ref<Product[]>([])
const pending = ref(false)
const error = ref(false)
const mounted = ref(false)
onMounted(() => { mounted.value = true })

watch(() => [...catalog.recentProductIds], async (ids) => {
  if (!ids.length) { products.value = []; return }
  pending.value = true
  error.value = false
  try {
    const response = await $fetch<ApiList<Product>>('/products', {
      baseURL: String(config.public.apiBase),
      query: { ids: ids.join(','), limit: ids.length }
    })
    const byId = new Map(response.data.map((product) => [product.id, product]))
    products.value = ids.map((id) => byId.get(id)).filter((product): product is Product => Boolean(product))
  } catch {
    error.value = true
  } finally {
    pending.value = false
  }
}, { immediate: true })
</script>

<template>
  <section v-if="mounted && catalog.recentProductIds.length" class="content-section recently-viewed">
    <UiSectionTitle title="Son görüntülediklerin" subtitle="Kaldığın yerden ürünlere dön." />
    <ProductGrid :products="products" :loading="pending" :error="error" empty-title="Görüntülenen ürün bulunamadı" />
  </section>
</template>
