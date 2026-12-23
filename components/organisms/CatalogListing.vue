<script setup lang="ts">
import type { ApiList, Product } from '~/types/catalog'
const props = defineProps<{ title: string; description: string; category?: string; categoryIds?: string[]; keywords?: string }>()
usePageSeo(props.title, props.description)
const { data, pending, error } = await useProducts('/products?limit=100')
const { data: brandData } = await useCatalog().brands()
const sort = ref('featured')
const brandId = ref('')
const maxPrice = ref(4500)
const page = ref(1)
const pageSize = 12
const ui = useUiStore()
const products = computed(() => {
  let list = data.value?.data ?? []
  if (props.category) list = list.filter((product) => product.categoryId === props.category || product.categorySlug === props.category)
  if (props.categoryIds?.length) list = list.filter((product) => props.categoryIds?.includes(product.categoryId))
  if (props.keywords) {
    const keywords = props.keywords.split(',').map((word) => word.trim().toLocaleLowerCase('tr-TR'))
    list = list.filter((product) => keywords.some((word) => `${product.name} ${product.category}`.toLocaleLowerCase('tr-TR').includes(word)))
  }
  if (brandId.value) list = list.filter((product) => product.brandId === brandId.value)
  list = list.filter((product) => product.price <= maxPrice.value)
  if (sort.value === 'featured') list = [...list].sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || Number(b.featured) - Number(a.featured) || b.reviewCount - a.reviewCount)
  if (sort.value === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
  if (sort.value === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
  if (sort.value === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
  return list
})
const pageCount = computed(() => Math.max(1, Math.ceil(products.value.length / pageSize)))
const visibleProducts = computed(() => products.value.slice((page.value - 1) * pageSize, page.value * pageSize))
watch([brandId, maxPrice, sort], () => { page.value = 1 })
function resetFilters() { brandId.value = ''; maxPrice.value = 4500; sort.value = 'featured'; page.value = 1 }
</script>
<template><div><Breadcrumbs :items="[{label:'Ana sayfa',to:'/'},{label:title}]"/><PageIntro eyebrow="LUNA BEAUTY EDIT" :title="title" :description="description"/><div class="listing-toolbar"><span>{{ products.length }} ürün</span><div class="listing-controls"><button class="filter-trigger" type="button" @click="ui.filterDrawerOpen=true">Filtrele</button><SortSelect v-model="sort"/></div></div><div class="catalog-layout"><aside class="listing-filters"><FilterDrawer :brands="brandData?.data ?? []" v-model:brand-id="brandId" v-model:max-price="maxPrice" @reset="resetFilters"/></aside><div><ProductGrid :products="visibleProducts" :loading="pending" :error="Boolean(error)"/><nav v-if="pageCount>1" class="pagination" aria-label="Ürün sayfaları"><button type="button" :disabled="page===1" @click="page--">Önceki</button><span>Sayfa {{ page }} / {{ pageCount }}</span><button type="button" :disabled="page===pageCount" @click="page++">Sonraki</button></nav></div></div><Teleport to="body"><div v-if="ui.filterDrawerOpen" class="drawer-backdrop mobile-filter-backdrop" @click.self="ui.filterDrawerOpen=false"><aside class="side-drawer filter-mobile"><header><h2>Filtreler</h2><button type="button" aria-label="Kapat" @click="ui.filterDrawerOpen=false">×</button></header><FilterDrawer :brands="brandData?.data ?? []" v-model:brand-id="brandId" v-model:max-price="maxPrice" @reset="resetFilters"/><UiButton @click="ui.filterDrawerOpen=false">{{ products.length }} ürünü göster</UiButton></aside></div></Teleport></div></template>
