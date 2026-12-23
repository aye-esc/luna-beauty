<script setup lang="ts">import type { Product } from '~/types/catalog'; defineProps<{ products: Product[]; error?: boolean }>()</script>
<template><UiNotice>Kampanya fiyatları demo kataloğunda %15 indirim kuralıyla hesaplanır; gerçek mağaza fiyatı veya kampanyası değildir.</UiNotice><ProductGrid :products="products" :error="error" empty-title="Şu anda kampanya ürünü yok"/></template>
