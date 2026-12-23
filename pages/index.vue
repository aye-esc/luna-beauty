<script setup lang="ts">
const catalog = useCatalog()
usePageSeo('Güzellik ve bakım', 'Makyaj, parfüm ve cilt bakımı ürünlerini keşfet. Luna Beauty demo mağazası.')
const [featuredReq, categoryReq, brandReq] = await Promise.all([catalog.featured(), catalog.categories(), catalog.brands()])
</script>
<template><div class="home-page"><HeroBanner/><BenefitsRow/><section class="content-section"><UiSectionTitle title="Ritüelini keşfet" subtitle="Kendine ayırdığın zamanı güzelleştir."/><CategoryRail :categories="categoryReq.data.value?.data ?? []"/></section><section class="content-section"><UiSectionTitle title="Editörün seçtikleri" subtitle="Yeni keşifler ve günlük favoriler."/><ProductGrid :products="featuredReq.data.value?.data ?? []" :loading="featuredReq.pending.value" :error="Boolean(featuredReq.error.value)"/></section><section class="content-section brand-section"><UiSectionTitle title="Sevilen markalar"/><div class="brand-grid"><BrandPill v-for="brand in brandReq.data.value?.data ?? []" :key="brand.id" :brand="brand"/></div></section><NewsletterPanel/></div></template>
