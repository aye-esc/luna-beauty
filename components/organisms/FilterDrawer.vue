<script setup lang="ts">
import type { CatalogBrand, CatalogCategory } from '~/types/catalog'

withDefaults(defineProps<{
  brands: CatalogBrand[]
  categories?: CatalogCategory[]
  brandId: string
  categoryId?: string
  minPrice?: number
  maxPrice: number
  minRating: number
  inStock: boolean
  onSale: boolean
}>(), { categories: () => [], categoryId: '', minPrice: 0 })
const emit = defineEmits<{
  'update:brandId': [value: string]
  'update:categoryId': [value: string]
  'update:minPrice': [value: number]
  'update:maxPrice': [value: number]
  'update:minRating': [value: number]
  'update:inStock': [value: boolean]
  'update:onSale': [value: boolean]
  reset: []
}>()
</script>

<template>
  <div class="filter-content">
    <div class="filter-heading"><strong>Filtrele</strong><button class="filter-reset" type="button" @click="emit('reset')">Temizle</button></div>
    <label v-if="categories.length" class="filter-label">Kategori / ürün türü<select :value="categoryId" @change="emit('update:categoryId', ($event.target as HTMLSelectElement).value)"><option value="">Tüm kategoriler</option><option v-for="category in categories" :key="category.id" :value="category.id">{{ category.name }}</option></select></label>
    <label class="filter-label">Marka<select :value="brandId" @change="emit('update:brandId', ($event.target as HTMLSelectElement).value)"><option value="">Tüm markalar</option><option v-for="brand in brands" :key="brand.id" :value="brand.id">{{ brand.name }}</option></select></label>
    <div class="filter-price-group"><span>Fiyat aralığı</span><div class="filter-price-row"><label>En az <strong class="filter-value">{{ minPrice.toLocaleString('tr-TR') }} ₺</strong><input type="range" min="0" max="4500" step="50" :value="minPrice" :aria-label="`Minimum fiyat ${minPrice} lira`" @input="emit('update:minPrice', Math.min(Number(($event.target as HTMLInputElement).value), maxPrice))"></label><label>En çok <strong class="filter-value">{{ maxPrice.toLocaleString('tr-TR') }} ₺</strong><input type="range" min="500" max="4500" step="50" :value="maxPrice" :aria-label="`Maksimum fiyat ${maxPrice} lira`" @input="emit('update:maxPrice', Math.max(Number(($event.target as HTMLInputElement).value), minPrice))"></label></div></div>
    <label class="filter-label">Minimum puan<select :value="minRating" @change="emit('update:minRating', Number(($event.target as HTMLSelectElement).value))"><option :value="0">Tüm puanlar</option><option :value="4">4 ve üzeri</option><option :value="4.5">4,5 ve üzeri</option></select></label>
    <label class="filter-check"><input type="checkbox" :checked="inStock" @change="emit('update:inStock', ($event.target as HTMLInputElement).checked)"> Stokta olanlar</label>
    <label class="filter-check"><input type="checkbox" :checked="onSale" @change="emit('update:onSale', ($event.target as HTMLInputElement).checked)"> İndirimli ürünler</label>
  </div>
</template>
