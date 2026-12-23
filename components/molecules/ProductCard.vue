<script setup lang="ts">
import type { Product } from '~/types/catalog'

const props = defineProps<{ product: Product }>()
const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const isFavorite = computed(() => favorites.productIds.includes(props.product.id))
</script>

<template>
  <article class="product-card">
    <NuxtLink class="product-card__image" :to="`/urun/${product.id}`">
      <img :src="product.image" :alt="product.name" loading="lazy">
      <UiBadge v-if="product.bestseller" class="product-card__badge" tone="dark">Çok sevilen</UiBadge>
    </NuxtLink>
    <button class="favorite-toggle" :aria-label="isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'" :aria-pressed="isFavorite" @click="favorites.toggle(product.id)">{{ isFavorite ? '♥' : '♡' }}</button>
    <div class="product-card__body">
      <NuxtLink class="product-card__brand" :to="`/marka/${product.brandId}`">{{ product.brand }}</NuxtLink>
      <NuxtLink class="product-card__name" :to="`/urun/${product.id}`">{{ product.name }}</NuxtLink>
      <UiRating :rating="product.rating" :count="product.reviewCount" />
      <ProductPrice :product="product" />
      <div class="product-card__actions">
        <UiButton variant="outline" :disabled="product.stock < 1" @click="cart.add(product); ui.toast(`${product.name} sepete eklendi.`, 'success')">{{ product.stock > 0 ? 'Sepete ekle' : 'Tükendi' }}</UiButton>
        <UiButton variant="text" @click="ui.quickViewProductId = product.id">Hızlı bakış</UiButton>
      </div>
    </div>
  </article>
</template>
