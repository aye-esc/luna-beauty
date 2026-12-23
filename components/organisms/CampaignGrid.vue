<script setup lang="ts">import type { Product } from '~/types/catalog'; defineProps<{ products: Product[]; error?: boolean }>()</script>
<template><UiNotice>Bu sayfa demo kampanya seçkisini gösterir. Ürün fiyatlarında indirim uygulanmaz.</UiNotice><ProductGrid :products="products" :error="error" empty-title="Şu anda kampanya ürünü yok"/></template>
