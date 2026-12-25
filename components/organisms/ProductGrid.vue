<script setup lang="ts">
import type { Product } from '~/types/catalog'

const props = defineProps<{ products: Product[]; loading?: boolean; error?: boolean; emptyTitle?: string }>()
const catalog = useCatalogStore()
const actions = useProductActions()
watch(() => props.products, (value) => { if (value.length) catalog.setProducts(value) }, { immediate: true })
</script>
<template>
  <UiLoading v-if="loading" />
  <UiNotice v-else-if="error" tone="error">Ürünler yüklenemedi. Yerel API'nin çalıştığından emin olun ve sayfayı yenileyin.</UiNotice>
  <UiEmptyState v-else-if="products.length === 0" :title="emptyTitle ?? 'Ürün bulunamadı'" description="Bu seçimde henüz ürün yok. Diğer kategorilere göz atabilirsin.">
    <NuxtLink class="button button--outline" to="/makyaj">Alışverişe devam et</NuxtLink>
  </UiEmptyState>
  <div v-else class="product-grid">
    <ProductCard v-for="product in products" :key="product.id" :product="product" :is-favorite="actions.isFavorite(product.id)" @favorite="actions.toggleFavorite(product.id)" @add="actions.addToCart(product)" @quick-view="actions.openQuickView(product.id)" />
  </div>
</template>
