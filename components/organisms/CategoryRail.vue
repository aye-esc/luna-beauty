<script setup lang="ts">import type { CatalogCategory } from '~/types/catalog'; defineProps<{ categories: CatalogCategory[] }>()</script>
<template><div class="category-rail"><CategoryCard v-for="category in categories" :key="category.id" :category="category"/></div></template>
