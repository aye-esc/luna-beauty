<script setup lang="ts">
import type { ApiList, Product } from '~/types/catalog'

const route = useRoute()
const router = useRouter()
const ui = useUiStore()
const config = useRuntimeConfig()
const term = computed(() => typeof route.query.q === 'string' ? route.query.q.trim() : '')
usePageSeo('Ürün arama', 'Luna Beauty ürün ve marka kataloğunda ara.')
const input = ref(term.value)
const page = ref(Number(route.query.page) || 1)
const sort = ref(typeof route.query.sort === 'string' ? route.query.sort : 'featured')
const brandId = ref(typeof route.query.brand === 'string' ? route.query.brand : '')
const categoryId = ref(typeof route.query.category === 'string' ? route.query.category : '')
const minPrice = ref(Number(route.query.minPrice) || 0)
const maxPrice = ref(Number(route.query.maxPrice) || 4500)
const minRating = ref(Number(route.query.rating) || 0)
const inStock = ref(route.query.stock === '1')
const onSale = ref(route.query.sale === '1')
const [brandsRequest, categoriesRequest] = await Promise.all([useCatalog().brands(), useCatalog().categories()])
const query = computed(() => ({
  q: term.value, limit: 100, sort: sort.value,
  ...(brandId.value ? { brand: brandId.value } : {}),
  ...(categoryId.value ? { category: categoryId.value } : {}),
  ...(minPrice.value ? { minPrice: minPrice.value } : {}),
  ...(maxPrice.value < 4500 ? { maxPrice: maxPrice.value } : {})
}))
const request = await useFetch<ApiList<Product>>('/search', { baseURL: String(config.public.apiBase), query, watch: [query], immediate: Boolean(term.value) })
const { data, pending, error } = request
const products = computed(() => (data.value?.data ?? []).filter((product) => product.rating >= minRating.value && (!inStock.value || product.stock > 0) && (!onSale.value || product.campaign)))
const totalPages = computed(() => Math.max(1, Math.ceil((data.value?.meta.total ?? 0) / 12)))
const visibleProducts = computed(() => products.value.slice((page.value - 1) * 12, page.value * 12))

watch(term, (value) => { input.value = value; page.value = 1 })
watch([brandId, categoryId, minPrice, maxPrice, minRating, inStock, onSale, sort], () => { page.value = 1 })
watch([page, brandId, categoryId, minPrice, maxPrice, minRating, inStock, onSale, sort], () => {
  const next = { ...route.query }
  const values: Record<string, string> = {
    page: page.value > 1 ? String(page.value) : '', brand: brandId.value, category: categoryId.value,
    minPrice: minPrice.value ? String(minPrice.value) : '', maxPrice: maxPrice.value < 4500 ? String(maxPrice.value) : '',
    rating: minRating.value ? String(minRating.value) : '', stock: inStock.value ? '1' : '',
    sale: onSale.value ? '1' : '', sort: sort.value !== 'featured' ? sort.value : ''
  }
  for (const [key, value] of Object.entries(values)) {
    if (value) next[key] = value
    else delete next[key]
  }
  void router.replace({ query: next })
})
watch(() => route.query, (value) => {
  input.value = typeof value.q === 'string' ? value.q : ''
  page.value = Math.max(1, Number(value.page) || 1)
  brandId.value = typeof value.brand === 'string' ? value.brand : ''
  categoryId.value = typeof value.category === 'string' ? value.category : ''
  minPrice.value = Number(value.minPrice) || 0
  maxPrice.value = Number(value.maxPrice) || 4500
  minRating.value = Number(value.rating) || 0
  inStock.value = value.stock === '1'
  onSale.value = value.sale === '1'
  sort.value = typeof value.sort === 'string' ? value.sort : 'featured'
})
function submit(): void {
  const value = input.value.trim()
  if (value) void router.push({ path: '/arama', query: { q: value } })
}
function resetFilters(): void {
  brandId.value = ''; categoryId.value = ''; minPrice.value = 0; maxPrice.value = 4500
  minRating.value = 0; inStock.value = false; onSale.value = false; sort.value = 'featured'; page.value = 1
}
</script>

<template>
  <Breadcrumbs :items="[{ label: 'Ana sayfa', to: '/' }, { label: 'Arama' }]" />
  <PageIntro eyebrow="ARAMA" :title="term ? `“${term}” için sonuçlar` : 'Ne arıyorsun?'" description="Ürün, marka veya kategori adına göre keşfet." />
  <form class="search-page-form" @submit.prevent="submit"><UiInput v-model="input" placeholder="Örn. nemlendirici" /><UiButton type="submit">Ara</UiButton></form>
  <UiEmptyState v-if="!term" title="Aramaya başla" description="Bir ürün, marka veya kategori adı yazıp ara." />
  <template v-else>
    <div class="listing-toolbar"><span>{{ products.length }} sonuç</span><div class="listing-controls"><button class="filter-trigger" type="button" @click="ui.filterDrawerOpen = true">Filtrele</button><SortSelect v-model="sort" /></div></div>
    <div class="catalog-layout"><aside class="listing-filters"><FilterDrawer :brands="brandsRequest.data.value?.data ?? []" :categories="categoriesRequest.data.value?.data ?? []" v-model:brand-id="brandId" v-model:category-id="categoryId" v-model:min-price="minPrice" v-model:max-price="maxPrice" v-model:min-rating="minRating" v-model:in-stock="inStock" v-model:on-sale="onSale" @reset="resetFilters" /></aside><div><ProductGrid :products="visibleProducts" :loading="pending" :error="Boolean(error)" empty-title="Sonuç bulunamadı" /><nav v-if="totalPages > 1" class="pagination" aria-label="Arama sayfaları"><button type="button" :disabled="page === 1" @click="page--">Önceki</button><span>Sayfa {{ page }} / {{ totalPages }}</span><button type="button" :disabled="page === totalPages" @click="page++">Sonraki</button></nav></div></div>
    <Teleport to="body"><div v-if="ui.filterDrawerOpen" class="drawer-backdrop mobile-filter-backdrop" @click.self="ui.filterDrawerOpen = false"><aside class="side-drawer filter-mobile" aria-label="Arama filtreleri"><header><h2>Filtreler</h2><button type="button" aria-label="Kapat" @click="ui.filterDrawerOpen = false">×</button></header><FilterDrawer :brands="brandsRequest.data.value?.data ?? []" :categories="categoriesRequest.data.value?.data ?? []" v-model:brand-id="brandId" v-model:category-id="categoryId" v-model:min-price="minPrice" v-model:max-price="maxPrice" v-model:min-rating="minRating" v-model:in-stock="inStock" v-model:on-sale="onSale" @reset="resetFilters" /><UiButton @click="ui.filterDrawerOpen = false">{{ products.length }} ürünü göster</UiButton></aside></div></Teleport>
  </template>
</template>
