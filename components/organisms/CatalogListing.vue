<script setup lang="ts">
import type { ApiList, CatalogCategory, Product } from '~/types/catalog'

const props = defineProps<{ title: string; description: string; category?: string; categoryIds?: string[]; keywords?: string }>()
usePageSeo(props.title, props.description)
const route = useRoute()
const router = useRouter()
const ui = useUiStore()
const config = useRuntimeConfig()
const categoriesRequest = await useCatalog().categories()
const brandsRequest = await useCatalog().brands()
const categories = computed(() => {
  const all = categoriesRequest.data.value?.data ?? []
  if (props.categoryIds?.length) return all.filter((category) => props.categoryIds?.includes(category.id))
  return props.category ? all.filter((category) => category.id === props.category || category.slug === props.category) : all
})
const numberQuery = (key: string, fallback: number) => {
  const value = Number(route.query[key])
  return Number.isFinite(value) ? value : fallback
}
const sort = ref(typeof route.query.sort === 'string' ? route.query.sort : 'featured')
const brandId = ref(typeof route.query.brand === 'string' ? route.query.brand : '')
const categoryId = ref(typeof route.query.category === 'string' ? route.query.category : '')
const minPrice = ref(numberQuery('minPrice', 0))
const maxPrice = ref(numberQuery('maxPrice', 4500))
const minRating = ref(numberQuery('rating', 0))
const inStock = ref(route.query.stock === '1')
const onSale = ref(route.query.sale === '1')
const page = ref(1)
const pageSize = 12
const query = computed(() => ({
  limit: 100,
  sort: sort.value,
  minPrice: minPrice.value || undefined,
  maxPrice: maxPrice.value < 4500 ? maxPrice.value : undefined,
  ...(brandId.value ? { brand: brandId.value } : {}),
  ...(categoryId.value ? { category: categoryId.value } : {})
}))
const request = await useFetch<ApiList<Product>>('/products', { baseURL: String(config.public.apiBase), query, watch: [query] })
const { data, pending, error } = request
const products = computed(() => {
  let list = data.value?.data ?? []
  const allowedCategories = props.categoryIds
  if (props.category && !allowedCategories?.length) list = list.filter((product) => product.categoryId === props.category || product.categorySlug === props.category)
  if (allowedCategories?.length) list = list.filter((product) => allowedCategories.includes(product.categoryId))
  if (props.keywords) {
    const keywords = props.keywords.split(',').map((word) => word.trim().toLocaleLowerCase('tr-TR'))
    list = list.filter((product) => keywords.some((word) => `${product.name} ${product.category}`.toLocaleLowerCase('tr-TR').includes(word)))
  }
  return list.filter((product) => product.rating >= minRating.value && (!inStock.value || product.stock > 0) && (!onSale.value || product.campaign))
})
const pageCount = computed(() => Math.max(1, Math.ceil(products.value.length / pageSize)))
const visibleProducts = computed(() => products.value.slice((page.value - 1) * pageSize, page.value * pageSize))

watch([brandId, categoryId, minPrice, maxPrice, sort, minRating, inStock, onSale], () => { page.value = 1 })
watch([brandId, categoryId, minPrice, maxPrice, sort, minRating, inStock, onSale], () => {
  const next = { ...route.query }
  const values: Record<string, string> = {
    brand: brandId.value,
    category: categoryId.value,
    minPrice: minPrice.value ? String(minPrice.value) : '',
    maxPrice: maxPrice.value < 4500 ? String(maxPrice.value) : '',
    rating: minRating.value ? String(minRating.value) : '',
    stock: inStock.value ? '1' : '',
    sale: onSale.value ? '1' : '',
    sort: sort.value !== 'featured' ? sort.value : ''
  }
  for (const [key, value] of Object.entries(values)) {
    if (value) next[key] = value
    else delete next[key]
  }
  void router.replace({ query: next })
})
watch(() => route.query, (value) => {
  brandId.value = typeof value.brand === 'string' ? value.brand : ''
  categoryId.value = typeof value.category === 'string' ? value.category : ''
  minPrice.value = numberQuery('minPrice', 0)
  maxPrice.value = numberQuery('maxPrice', 4500)
  minRating.value = numberQuery('rating', 0)
  inStock.value = value.stock === '1'
  onSale.value = value.sale === '1'
  sort.value = typeof value.sort === 'string' ? value.sort : 'featured'
})
function resetFilters(): void {
  brandId.value = ''; categoryId.value = ''; minPrice.value = 0; maxPrice.value = 4500
  minRating.value = 0; inStock.value = false; onSale.value = false; sort.value = 'featured'; page.value = 1
}
</script>

<template>
  <div>
    <Breadcrumbs :items="[{ label: 'Ana sayfa', to: '/' }, { label: title }]" />
    <PageIntro eyebrow="LUNA BEAUTY EDIT" :title="title" :description="description" />
    <div class="listing-toolbar"><span>{{ products.length }} ürün</span><div class="listing-controls"><button class="filter-trigger" type="button" @click="ui.filterDrawerOpen = true">Filtrele</button><SortSelect v-model="sort" /></div></div>
    <div class="catalog-layout">
      <aside class="listing-filters"><FilterDrawer :brands="brandsRequest.data.value?.data ?? []" :categories="categories" v-model:brand-id="brandId" v-model:category-id="categoryId" v-model:min-price="minPrice" v-model:max-price="maxPrice" v-model:min-rating="minRating" v-model:in-stock="inStock" v-model:on-sale="onSale" @reset="resetFilters" /></aside>
      <div><ProductGrid :products="visibleProducts" :loading="pending" :error="Boolean(error)" /><nav v-if="pageCount > 1" class="pagination" aria-label="Ürün sayfaları"><button type="button" :disabled="page === 1" @click="page--">Önceki</button><span>Sayfa {{ page }} / {{ pageCount }}</span><button type="button" :disabled="page === pageCount" @click="page++">Sonraki</button></nav></div>
    </div>
    <Teleport to="body"><div v-if="ui.filterDrawerOpen" class="drawer-backdrop mobile-filter-backdrop" @click.self="ui.filterDrawerOpen = false"><aside class="side-drawer filter-mobile" aria-label="Ürün filtreleri"><header><h2>Filtreler</h2><button type="button" aria-label="Kapat" @click="ui.filterDrawerOpen = false">×</button></header><FilterDrawer :brands="brandsRequest.data.value?.data ?? []" :categories="categories" v-model:brand-id="brandId" v-model:category-id="categoryId" v-model:min-price="minPrice" v-model:max-price="maxPrice" v-model:min-rating="minRating" v-model:in-stock="inStock" v-model:on-sale="onSale" @reset="resetFilters" /><UiButton @click="ui.filterDrawerOpen = false">{{ products.length }} ürünü göster</UiButton></aside></div></Teleport>
  </div>
</template>
