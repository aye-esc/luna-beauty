<script setup lang="ts">
import type { CatalogCategory } from '~/types/catalog'
const props = defineProps<{ category: CatalogCategory }>()
const routes: Record<string, string> = { makeup: '/makyaj', lips: '/makyaj', eyes: '/makyaj', fragrance: '/parfum', 'hair-body': '/sac-bakimi' }
const images: Record<string, string> = { cleanser: '/images/skincare-set.jpg', toner: '/images/cream-jar.jpg', serum: '/images/campaign-skincare.jpg', moisturizer: '/images/cream-jar.jpg', sunscreen: '/images/skincare-set.jpg', makeup: '/images/foundation.jpg', lips: '/images/lipstick.jpg', eyes: '/images/mascara.webp', fragrance: '/images/perfume.jpg', 'hair-body': '/images/haircare.jpg' }
const route = computed(() => routes[props.category.id] ?? '/cilt-bakimi')
const image = computed(() => images[props.category.id] ?? '/images/skincare-set.jpg')
</script>
<template><NuxtLink class="category-card" :to="route"><img :src="image" :alt="category.name" loading="lazy"><span>{{ category.productCount }} ürün</span><strong>{{ category.name }}</strong><small>Keşfet <span aria-hidden="true">→</span></small></NuxtLink></template>
