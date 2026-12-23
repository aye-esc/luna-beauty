<script setup lang="ts">
import type { ApiList, Product } from '~/types/catalog'

const catalog = useCatalog()
const config = useRuntimeConfig()
usePageSeo('Güzellik ve bakım', 'Makyaj, parfüm, cilt bakımı ve yeni keşifler için Luna Beauty demo mağazası.')

const [categoryReq, brandReq, campaignReq, bestsellerReq, arrivalReq] = await Promise.all([
  catalog.categories(),
  catalog.brands(),
  useFetch<ApiList<Product>>('/campaigns', { baseURL: String(config.public.apiBase) }),
  useFetch<ApiList<Product>>('/bestsellers', { baseURL: String(config.public.apiBase) }),
  useFetch<ApiList<Product>>('/new-arrivals', { baseURL: String(config.public.apiBase) })
])
</script>

<template>
  <div class="home-page">
    <HeroBanner />

    <section class="content-section home-deals">
      <div class="section-title">
        <div><span class="eyebrow">LUNA BEAUTY FIRSATLARI</span><h2>Özel fiyatlar</h2><p>Katalogdaki ürünlerde geçerli %15 demo kampanya seçkisi.</p></div>
        <NuxtLink to="/kampanyalar">Tüm kampanyalar <span aria-hidden="true">→</span></NuxtLink>
      </div>
      <ProductGrid :products="campaignReq.data.value?.data.slice(0, 4) ?? []" :loading="campaignReq.pending.value" :error="Boolean(campaignReq.error.value)" />
    </section>

    <section class="content-section home-discover">
      <UiSectionTitle title="Keşfet" subtitle="İhtiyacına göre güzellik alanını seç." />
      <CategoryRail :categories="categoryReq.data.value?.data ?? []" />
    </section>

    <section class="content-section home-bestsellers">
      <div class="section-title">
        <div><span class="eyebrow">TOPLULUĞUN SEÇİMİ</span><h2>Çok satanlar</h2><p>Demo kataloğunda öne çıkan ürünler.</p></div>
        <NuxtLink to="/makyaj">Ürünleri keşfet <span aria-hidden="true">→</span></NuxtLink>
      </div>
      <ProductGrid :products="bestsellerReq.data.value?.data.slice(0, 4) ?? []" :loading="bestsellerReq.pending.value" :error="Boolean(bestsellerReq.error.value)" />
    </section>

    <section class="content-section home-editorial">
      <div>
        <span class="eyebrow">LUNA BEAUTY SIGNATURE</span>
        <h2>Küçük ritüeller,<br><em>büyük iyi hisler.</em></h2>
        <p>Bakım, makyaj ve koku dünyasından sana uygun yeni favorileri keşfet.</p>
        <NuxtLink class="button button--solid" to="/ozel-setler">Özel seçkileri keşfet <span aria-hidden="true">→</span></NuxtLink>
      </div>
      <img src="/images/skincare-set.jpg" alt="Bakım rutini için yerel olarak saklanan cilt bakım ürünleri" loading="lazy">
    </section>

    <section class="content-section home-arrivals">
      <div class="section-title">
        <div><span class="eyebrow">KATALOĞA YENİ EKLENENLER</span><h2>Yeni keşifler</h2><p>Demo kataloğuna eklenen son ürünler.</p></div>
        <NuxtLink to="/arama?q=yeni">Tüm ürünler <span aria-hidden="true">→</span></NuxtLink>
      </div>
      <ProductGrid :products="arrivalReq.data.value?.data.slice(0, 4) ?? []" :loading="arrivalReq.pending.value" :error="Boolean(arrivalReq.error.value)" />
    </section>

    <RecentlyViewed />

    <section class="content-section brand-section">
      <div class="section-title">
        <div><span class="eyebrow">GÜZELLİK MARKALARI</span><h2>Markaları keşfet</h2><p>Demo kataloğundaki {{ brandReq.data.value?.meta.total ?? 0 }} markaya göz at.</p></div>
        <NuxtLink to="/markalar">Tüm markalar <span aria-hidden="true">→</span></NuxtLink>
      </div>
      <div class="brand-grid"><BrandPill v-for="brand in brandReq.data.value?.data ?? []" :key="brand.id" :brand="brand" /></div>
    </section>

    <BenefitsRow />
    <NewsletterPanel />
  </div>
</template>
