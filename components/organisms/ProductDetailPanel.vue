<script setup lang="ts">
import type { Product } from '~/types/catalog'

const props = defineProps<{ product: Product }>()
const cart = useCartStore()
const favorites = useFavoritesStore()
const added = ref(false)
const isFavorite = computed(() => favorites.productIds.includes(props.product.id))
</script>

<template>
  <div class="product-detail">
    <div class="product-detail__image"><img :src="product.image" :alt="product.name"></div>
    <div class="product-detail__body">
      <UiBadge tone="soft">{{ product.category }}</UiBadge>
      <NuxtLink class="product-card__brand" :to="`/marka/${product.brandId}`">{{ product.brand }}</NuxtLink>
      <div class="product-detail__title-row">
        <h1>{{ product.name }}</h1>
        <button type="button" class="product-detail__favorite" :aria-label="isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'" :aria-pressed="isFavorite" @click="favorites.toggle(product.id)">{{ isFavorite ? '♥' : '♡' }}</button>
      </div>
      <UiRating :rating="product.rating" :count="product.reviewCount" />
      <ProductPrice :product="product" />
      <p>{{ product.description }}</p>
      <p class="stock-note">{{ product.stock > 0 ? `Stokta ${product.stock} adet` : 'Stokta yok' }}</p>
      <UiButton :disabled="product.stock < 1" @click="cart.add(product); added = true">{{ added ? 'Sepete eklendi ✓' : 'Sepete ekle' }}</UiButton>
      <UiNotice>Bu sayfadaki fiyat ve stoklar demo verisidir.</UiNotice>
    </div>
  </div>
</template>
