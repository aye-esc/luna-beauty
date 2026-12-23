<script setup lang="ts">
import type { Product } from '~/types/catalog'

defineProps<{ product: Product }>()
const format = (amount: number) => new Intl.NumberFormat('tr-TR', {
  style: 'currency', currency: 'TRY', maximumFractionDigits: 0
}).format(amount)
</script>

<template>
  <div class="product-pricing">
    <del v-if="product.originalPrice && product.discountPercent">{{ format(product.originalPrice) }}</del>
    <UiPrice :amount="product.price" />
    <UiBadge v-if="product.originalPrice && product.discountPercent" tone="sale">-%{{ product.discountPercent }}</UiBadge>
  </div>
</template>
