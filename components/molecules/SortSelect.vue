<script setup lang="ts">
defineProps<{ modelValue: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <label class="sort-select">Sırala
    <select :value="modelValue" @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)">
      <option value="featured">Öne çıkanlar</option>
      <option value="popular">En popüler</option>
      <option value="price-asc">Fiyat artan</option>
      <option value="price-desc">Fiyat azalan</option>
      <option value="rating">En yüksek puan</option>
    </select>
  </label>
</template>
