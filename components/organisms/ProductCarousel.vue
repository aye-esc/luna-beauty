<script setup lang="ts">
import type { Product } from '~/types/catalog'
const props = withDefaults(defineProps<{ title: string; products: Product[]; loading?: boolean; error?: boolean; subtitle?: string; variant?: 'default' | 'sale' }>(), { variant: 'default' })
const rail = ref<HTMLElement | null>(null)
const actions = useProductActions()
function scroll(direction: number): void { rail.value?.scrollBy({ left: direction * Math.max(rail.value.clientWidth * .82, 300), behavior: 'smooth' }) }
</script>
<template>
  <section v-if="loading || error || products.length" class="product-carousel content-section" :class="`product-carousel--${variant}`">
    <div class="section-title"><div><span v-if="variant==='sale'" class="eyebrow">LUNA BEAUTY FIRSATLARI</span><h2>{{ title }}</h2><p v-if="subtitle">{{ subtitle }}</p></div><div class="carousel-controls"><button type="button" aria-label="Önceki ürünler" @click="scroll(-1)">←</button><button type="button" aria-label="Sonraki ürünler" @click="scroll(1)">→</button></div></div>
    <UiLoading v-if="loading"/><UiNotice v-else-if="error" tone="error">Ürünler yüklenemedi.</UiNotice>
    <div v-else ref="rail" class="product-carousel__rail"><ProductCard v-for="product in products" :key="product.id" :product="product" :is-favorite="actions.isFavorite(product.id)" @favorite="actions.toggleFavorite(product.id)" @add="actions.addToCart(product)" @quick-view="actions.openQuickView(product.id)"/></div>
  </section>
</template>
