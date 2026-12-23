<script setup lang="ts">import type { CatalogBrand } from '~/types/catalog'; defineProps<{ brand: CatalogBrand }>()</script>
<template><NuxtLink class="brand-pill" :to="`/marka/${brand.id}`">{{ brand.name }}<span>→</span></NuxtLink></template>
