<script setup lang="ts">
import type { Product } from '~/types/catalog'

const props = defineProps<{ product: Product; isFavorite: boolean }>()
const emit = defineEmits<{ favorite: []; add: []; quickView: [] }>()
</script>

<template>
  <article class="product-card">
    <NuxtLink class="product-card__image" :to="`/urun/${product.id}`">
      <img :src="product.image" :alt="product.name" loading="lazy">
      <UiBadge v-if="product.bestseller" class="product-card__badge" tone="dark">Çok sevilen</UiBadge>
    </NuxtLink>
    <button class="favorite-toggle" :aria-label="props.isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'" :aria-pressed="props.isFavorite" @click="emit('favorite')">{{ props.isFavorite ? '♥' : '♡' }}</button>
    <div class="product-card__body">
      <NuxtLink class="product-card__brand" :to="`/marka/${product.brandId}`">{{ product.brand }}</NuxtLink>
      <NuxtLink class="product-card__name" :to="`/urun/${product.id}`">{{ product.name }}</NuxtLink>
      <UiRating :rating="product.rating" :count="product.reviewCount" />
      <ProductPrice :product="product" />
      <div class="product-card__actions">
        <UiButton variant="outline" :disabled="product.stock < 1" @click="emit('add')">{{ product.stock > 0 ? 'Sepete ekle' : 'Tükendi' }}</UiButton>
        <UiButton variant="text" @click="emit('quickView')">Hızlı bakış</UiButton>
      </div>
    </div>
  </article>
</template>
