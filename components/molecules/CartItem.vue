<script setup lang="ts">
import type { CartItem as CartLine } from '~/types/catalog'

withDefaults(defineProps<{ line: CartLine; readonly?: boolean }>(), { readonly: false })
const emit = defineEmits<{ updateQuantity: [quantity: number]; remove: [] }>()
</script>
<template>
  <article class="cart-item">
    <img :src="line.product.image" :alt="line.product.name">
    <div class="cart-item__info">
      <NuxtLink :to="`/urun/${line.product.id}`"><strong>{{ line.product.name }}</strong></NuxtLink>
      <small>{{ line.product.brand }}</small>
      <UiPrice :amount="line.product.price" />
      <UiQuantity v-if="!readonly" :model-value="line.quantity" :max="Math.min(line.product.stock, 99)" @update:model-value="emit('updateQuantity', $event)" />
      <small v-else>Miktar: {{ line.quantity }}</small>
    </div>
    <button v-if="!readonly" class="remove-link" type="button" @click="emit('remove')">Kaldır</button>
  </article>
</template>
