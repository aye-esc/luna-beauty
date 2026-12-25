<script setup lang="ts">
import type { ApiList, SearchSuggestion } from '~/types/catalog'

const route = useRoute()
const config = useRuntimeConfig()
const term = ref(typeof route.query.q === 'string' ? route.query.q : '')
const debounced = useDebounce(term, 250)
const request = await useFetch<ApiList<SearchSuggestion>>('/search', {
  baseURL: String(config.public.apiBase),
  query: computed(() => ({ q: debounced.value.trim() })),
  immediate: false,
  watch: false
})
const hasSearched = ref(false)
let requestVersion = 0

watch(() => route.query.q, (value) => { term.value = typeof value === 'string' ? value : '' })
watch(debounced, async (value) => {
  const version = ++requestVersion
  hasSearched.value = false
  if (value.trim().length < 2) {
    request.data.value = undefined
    return
  }
  await request.refresh()
  if (version === requestVersion) hasSearched.value = true
}, { immediate: true })

function submit(): void {
  const value = term.value.trim()
  if (value) void navigateTo({ path: '/arama', query: { q: value } })
}
function select(productId: string): void { void navigateTo(`/urun/${encodeURIComponent(productId)}`) }
</script>

<template>
  <SearchBox v-model="term" :suggestions="request.data.value?.data ?? []" :loading="request.pending.value" :has-searched="hasSearched" @submit="submit" @select="select" />
</template>
