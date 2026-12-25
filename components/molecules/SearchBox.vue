<script setup lang="ts">
import type { SearchSuggestion } from '~/types/catalog'

const props = withDefaults(defineProps<{
  modelValue: string
  suggestions?: SearchSuggestion[]
  loading?: boolean
  hasSearched?: boolean
}>(), { suggestions: () => [], loading: false, hasSearched: false })
const emit = defineEmits<{
  'update:modelValue': [value: string]
  submit: []
  select: [productId: string]
}>()
const focused = ref(false)
function hideSuggestions(): void { globalThis.setTimeout(() => { focused.value = false }, 160) }
</script>

<template>
  <form class="search-box-wrap" role="search" @submit.prevent="emit('submit')">
    <div class="search-box">
      <input :value="props.modelValue" aria-label="Ürün veya marka ara" aria-autocomplete="list" :aria-expanded="focused && props.modelValue.trim().length >= 2" placeholder="Ürün, marka veya kategori ara" @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)" @focus="focused = true" @blur="hideSuggestions">
      <button type="submit" aria-label="Ara">⌕</button>
    </div>
    <div v-if="focused && props.modelValue.trim().length >= 2" class="search-suggestions" role="listbox" aria-label="Arama önerileri">
      <template v-if="!props.loading">
        <button v-for="item in props.suggestions.slice(0, 5)" :key="item.id" type="button" role="option" @mousedown.prevent="emit('select', item.id)">
          <img :src="item.image" alt=""><span><strong>{{ item.brand }}</strong>{{ item.name }}</span><UiPrice :amount="item.price" />
        </button>
      </template>
      <p v-if="props.loading">Sonuçlar aranıyor…</p>
      <p v-else-if="props.hasSearched && !props.suggestions.length">Sonuç bulunamadı.</p>
      <button v-if="props.hasSearched && props.suggestions.length" class="search-all" type="submit">Tüm sonuçları gör →</button>
    </div>
  </form>
</template>
