<script setup lang="ts">
import type { ApiList, CatalogBrand, Product } from '~/types/catalog'

const route = useRoute()
const router = useRouter()
const config = useRuntimeConfig()
const slug = String(route.params.slug)
const campaignPages: Record<string, { title: string; description: string; eyebrow: string }> = {
  'marka-firsatlari': { title: 'Marka fırsatları', description: 'Katalogda kampanyası bulunan markaların ürünlerini incele.', eyebrow: 'MARKA SEÇKİSİ' },
  'cilt-bakimi': { title: 'Cilt bakımı fırsatları', description: 'Kampanyalı temizleyici, tonik, serum, nemlendirici ve güneş koruyucu ürünleri.', eyebrow: 'CİLT BAKIMI' },
  makyaj: { title: 'Makyaj fırsatları', description: 'Makyaj, dudak ve göz kategorilerindeki kampanyalı ürünler.', eyebrow: 'MAKYAJ' },
  'set-hediye': { title: 'Set ve hediye fikirleri', description: 'Katalog adında set olduğu doğrulanan ürünler ve koku seçkisi.', eyebrow: 'SETLER VE HEDİYE' },
  'yeni-gelenler': { title: 'Yeni gelen keşifler', description: 'Demo kataloğuna en son eklenen güzellik ürünleri.', eyebrow: 'YENİ KEŞİFLER' },
  'cok-satanlar': { title: 'Çok satanlar', description: 'Katalogda çok satan olarak işaretlenmiş ürünler.', eyebrow: 'POPÜLER ÜRÜNLER' }
}
const pageInfo = campaignPages[slug]
if (!pageInfo) throw createError({ statusCode: 404, statusMessage: 'Kampanya seçkisi bulunamadı' })
usePageSeo(pageInfo.title, pageInfo.description)

const [catalogRequest, arrivalsRequest, bestsellerRequest, brandsRequest] = await Promise.all([
  useFetch<ApiList<Product>>('/products', { baseURL: String(config.public.apiBase), query: { limit: 100, sort: 'featured' } }),
  useFetch<ApiList<Product>>('/new-arrivals', { baseURL: String(config.public.apiBase) }),
  useFetch<ApiList<Product>>('/bestsellers', { baseURL: String(config.public.apiBase) }),
  useCatalog().brands()
])
const catalogProducts = computed(() => catalogRequest.data.value?.data ?? [])
const brandId = computed(() => typeof route.query.brand === 'string' ? route.query.brand : '')
const campaignProducts = computed(() => catalogProducts.value.filter((product) => product.campaign))
const matchingSetProducts = computed(() => catalogProducts.value.filter((product) => /set|gift|hediye/i.test(`${product.name} ${product.description}`)))
const hasSetProduct = computed(() => matchingSetProducts.value.length > 0)
const availableBrands = computed(() => {
  const brands = brandsRequest.data.value?.data ?? []
  const ids = new Set(campaignProducts.value.map((product) => product.brandId))
  return brands.filter((brand: CatalogBrand) => ids.has(brand.id))
})
const products = computed(() => {
  if (slug === 'marka-firsatlari') return campaignProducts.value.filter((product) => !brandId.value || product.brandId === brandId.value)
  if (slug === 'cilt-bakimi') return campaignProducts.value.filter((product) => ['cleanser', 'toner', 'serum', 'moisturizer', 'sunscreen'].includes(product.categoryId))
  if (slug === 'makyaj') return campaignProducts.value.filter((product) => ['makeup', 'lips', 'eyes'].includes(product.categoryId))
  if (slug === 'set-hediye') {
    const fragranceIdeas = catalogProducts.value.filter((product) => product.categoryId === 'fragrance' && product.bestseller).slice(0, 4)
    return [...new Map([...matchingSetProducts.value, ...fragranceIdeas].map((product) => [product.id, product])).values()]
  }
  if (slug === 'yeni-gelenler') return arrivalsRequest.data.value?.data ?? []
  return bestsellerRequest.data.value?.data ?? []
})
const pending = computed(() => catalogRequest.pending.value || arrivalsRequest.pending.value || bestsellerRequest.pending.value || brandsRequest.pending.value)
const failed = computed(() => Boolean(catalogRequest.error.value || arrivalsRequest.error.value || bestsellerRequest.error.value || brandsRequest.error.value))
function chooseBrand(id: string): void {
  void router.push({ query: { ...(id ? { brand: id } : {}) } })
}
</script>

<template>
  <section class="campaign-detail-page">
    <Breadcrumbs :items="[{ label: 'Ana sayfa', to: '/' }, { label: 'Kampanyalar', to: '/kampanyalar' }, { label: pageInfo.title }]" />
    <PageIntro :eyebrow="pageInfo.eyebrow" :title="pageInfo.title" :description="pageInfo.description" />
    <div v-if="slug === 'marka-firsatlari'" class="campaign-brand-filter" aria-label="Marka seçimi">
      <button type="button" :aria-pressed="!brandId" @click="chooseBrand('')">Tüm markalar</button>
      <button v-for="brand in availableBrands" :key="brand.id" type="button" :aria-pressed="brandId === brand.id" @click="chooseBrand(brand.id)">{{ brand.name }}</button>
    </div>
    <div class="section-title campaign-detail-title"><div><span class="eyebrow">{{ products.length }} ÜRÜN</span><h2>{{ slug === 'set-hediye' ? 'Setler ve hediye seçkisi' : pageInfo.title }}</h2></div><NuxtLink to="/kampanyalar">Tüm keşiflere dön →</NuxtLink></div>
    <ProductGrid :products="products" :loading="pending" :error="failed" :empty-title="slug === 'set-hediye' ? 'Bu seçkide eşleşen ürün yok' : 'Bu seçkide şu an ürün yok'" />
    <UiNotice v-if="slug === 'set-hediye' && !hasSetProduct">Set adı taşıyan katalog ürünü bulunmadığında, listede yalnızca gerçek çok satan parfüm ürünleri hediye fikri olarak gösterilir.</UiNotice>
    <UiNotice>Bu seçki yerel demo kataloğundaki ürünlerden oluşturulur; gerçek marka kampanyası veya sosyal medya verisi içermez.</UiNotice>
  </section>
</template>
