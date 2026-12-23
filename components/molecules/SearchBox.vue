<script setup lang="ts">
const term = ref('')
const focused = ref(false)
const route = useRoute()
const debounced = useDebounce(term, 250)
const config = useRuntimeConfig()
const suggestions = await useFetch<{ data: Array<{ id: string; name: string; brand: string; image: string; price: number }> }>('/search', { baseURL: String(config.public.apiBase), query: computed(() => ({ q: debounced.value })), immediate: false, watch: false })
if (typeof route.query.q === 'string') term.value = route.query.q
watch(() => route.query.q, (value) => { if (typeof value === 'string') term.value = value })
watch(debounced, (value) => { if (value.trim().length >= 2) suggestions.refresh() })
function submit() { const value = term.value.trim(); if (value) navigateTo({ path: '/arama', query: { q: value } }) }
function hideSuggestions() { globalThis.setTimeout(() => { focused.value = false }, 180) }
</script>
<template><form class="search-box-wrap" role="search" @submit.prevent="submit"><div class="search-box"><input v-model="term" aria-label="Ürün veya marka ara" placeholder="Ürün, marka veya kategori ara" @focus="focused=true" @blur="hideSuggestions"><button type="submit" aria-label="Ara">⌕</button></div><div v-if="focused && debounced.trim().length>=2" class="search-suggestions"><NuxtLink v-for="item in (suggestions.data.value?.data ?? []).slice(0,5)" :key="item.id" :to="`/urun/${item.id}`"><img :src="item.image" :alt="item.name"><span><strong>{{ item.brand }}</strong>{{ item.name }}</span><UiPrice :amount="item.price"/></NuxtLink><p v-if="suggestions.pending.value">Sonuçlar aranıyor…</p><p v-else-if="!suggestions.data.value?.data.length">Sonuç bulunamadı.</p><button class="search-all" type="submit">Tüm sonuçları gör →</button></div></form></template>
