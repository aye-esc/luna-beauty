<script setup lang="ts">
import type { ApiList, Product } from '~/types/catalog'
const catalog = useCatalog()
const config = useRuntimeConfig()
usePageSeo('Güzellik ve bakım', 'Makyaj, parfüm, cilt bakımı ve seçili ürün fırsatları için Luna Beauty demo mağazası.')
const [categoryReq, brandReq, campaignReq, bestsellerReq, lunaReq] = await Promise.all([
  catalog.categories(), catalog.brands(),
  useFetch<ApiList<Product>>('/campaigns', { baseURL: String(config.public.apiBase) }),
  useFetch<ApiList<Product>>('/bestsellers', { baseURL: String(config.public.apiBase) }),
  useFetch<ApiList<Product>>('/products', { baseURL: String(config.public.apiBase), query: { brand: 'luna-beauty', limit: 100, sort: 'featured' } })
])
const deals = computed(() => campaignReq.data.value?.data ?? [])
const signature = computed(() => lunaReq.data.value?.data ?? [])
</script>
<template>
  <div class="home-page">
    <HeroBanner />
    <section class="home-discovery-pair content-section"><NuxtLink class="discovery-tile discovery-tile--calendar" to="/ozel-setler"><img src="/images/skincare-set.jpg" alt="Bakım seti seçkisi"><span><small>HEDİYE SEÇKİSİ</small><strong>Ritüelini hediye et</strong><b>Setleri keşfet →</b></span></NuxtLink><NuxtLink class="discovery-tile discovery-tile--social" to="/kampanyalar/makyaj"><img src="/images/campaign-lipstick.jpg" alt="Renkli dudak makyajı seçkisi"><span><small>GÜZELLİK KEŞİFLERİ</small><strong>Rengine karar ver</strong><b>Makyajı keşfet →</b></span></NuxtLink></section>
    <ProductCarousel title="Özel fiyatlar" subtitle="Kampanya işaretli ürünlerde %15 demo indirimi." :products="deals" :loading="campaignReq.pending.value" :error="Boolean(campaignReq.error.value)" variant="sale" />
    <section class="content-section"><UiSectionTitle title="Güzellik dünyasını keşfet" subtitle="Katalogdaki ürün gruplarına göre alışveriş yap."/><CategoryRail :categories="categoryReq.data.value?.data ?? []"/></section>
    <ProductCarousel title="Çok satanlar" subtitle="Demo kataloğunda öne çıkan ürünler." :products="bestsellerReq.data.value?.data ?? []" :loading="bestsellerReq.pending.value" :error="Boolean(bestsellerReq.error.value)" />
    <section class="home-editorial signature-editorial"><div><span class="eyebrow">LUNA SIGNATURE · ÖZEL KOLEKSİYON</span><h2>Küçük ritüeller,<br><em>büyük iyi hisler.</em></h2><p>Luna Beauty markası altında katalogda yer alan seçili bakım ve güzellik ürünleri.</p><NuxtLink class="button button--solid" to="/marka/luna-beauty">Koleksiyonu görüntüle →</NuxtLink></div><img src="/images/skincare-set.jpg" alt="Luna Beauty bakım koleksiyonu" loading="lazy"/></section>
    <ProductCarousel title="Luna Signature seçkisi" subtitle="Katalogdaki Luna Beauty markasına ait ürünler." :products="signature" :loading="lunaReq.pending.value" :error="Boolean(lunaReq.error.value)" />
    <RecentlyViewed />
    <section class="content-section brand-section"><div class="section-title"><div><span class="eyebrow">GÜZELLİK MARKALARI</span><h2>Markaları keşfet</h2><p>Demo kataloğundaki {{ brandReq.data.value?.meta.total ?? 0 }} markaya göz at.</p></div><NuxtLink to="/markalar">Tüm markalar →</NuxtLink></div><div class="brand-grid"><BrandPill v-for="brand in brandReq.data.value?.data ?? []" :key="brand.id" :brand="brand"/></div></section>
    <BenefitsRow />
  </div>
</template>
