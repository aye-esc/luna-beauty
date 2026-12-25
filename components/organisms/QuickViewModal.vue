<script setup lang="ts">
import type { ApiProduct, Product } from '~/types/catalog'

const ui = useUiStore()
const catalog = useCatalogStore()
const cart = useCartStore()
const config = useRuntimeConfig()
const overlay = ref<HTMLElement | null>(null)
const product = ref<Product | null>(null)
const loading = ref(false)
const error = ref(false)
let requestVersion = 0

watch(() => ui.quickViewProductId, async (id) => {
  const version = ++requestVersion
  product.value = null
  error.value = false
  if (!id) { loading.value = false; return }
  await nextTick()
  overlay.value?.focus()
  const existing = catalog.products.find((item) => item.id === id)
  if (existing) { product.value = existing; loading.value = false; return }
  loading.value = true
  try {
    const response = await $fetch<ApiProduct>(`/products/${encodeURIComponent(id)}`, { baseURL: String(config.public.apiBase) })
    if (version === requestVersion && ui.quickViewProductId === id) product.value = response.data
  } catch {
    if (version === requestVersion) error.value = true
  } finally {
    if (version === requestVersion) loading.value = false
  }
}, { immediate: true })

function close(): void { ui.quickViewProductId = '' }
</script>

<template>
  <Teleport to="body">
    <div v-if="ui.quickViewProductId" ref="overlay" class="modal-backdrop" role="presentation" tabindex="-1" @click.self="close" @keydown.esc.stop.prevent="close">
      <section class="quick-view" role="dialog" aria-modal="true" aria-label="Hızlı ürün önizlemesi">
        <button class="modal-close" type="button" aria-label="Kapat" @click="close">×</button>
        <template v-if="product">
          <img :src="product.image" :alt="product.name">
          <div><UiBadge>{{ product.category }}</UiBadge><span class="product-card__brand">{{ product.brand }}</span><h2>{{ product.name }}</h2><UiRating :rating="product.rating" :count="product.reviewCount" /><ProductPrice :product="product" /><p>{{ product.description }}</p><UiButton :disabled="product.stock < 1" @click="cart.add(product); ui.toast(`${product.name} sepete eklendi.`, 'success')">{{ product.stock > 0 ? 'Sepete ekle' : 'Tükendi' }}</UiButton><NuxtLink :to="`/urun/${product.id}`" @click="close">Ürün detayına git →</NuxtLink></div>
        </template>
        <UiNotice v-else-if="error" tone="error">Ürün bilgisi yüklenemedi.</UiNotice>
        <UiLoading v-else-if="loading" />
      </section>
    </div>
  </Teleport>
</template>
