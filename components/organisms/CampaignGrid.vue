<script setup lang="ts">
import type { Product } from '~/types/catalog'

defineProps<{ products: Product[]; error?: boolean }>()
const cards = [
  { title: 'Marka fırsatları', text: 'Katalogda kampanyası bulunan markaların gerçek ürünlerini keşfet.', image: '/images/campaign-fragrance.jpg', to: '/kampanyalar/marka-firsatlari', label: 'Markaları gör' },
  { title: 'Cilt bakımı fırsatları', text: 'Temizleyici, serum, nemlendirici ve güneş koruyucu seçkisi.', image: '/images/campaign-skincare.jpg', to: '/kampanyalar/cilt-bakimi', label: 'Cilt bakımını keşfet' },
  { title: 'Makyaj seçkisi', text: 'Makyaj, dudak ve göz kategorilerindeki kampanyalı ürünler.', image: '/images/campaign-lipstick.jpg', to: '/kampanyalar/makyaj', label: 'Makyajı keşfet' },
  { title: 'Set ve hediye fikirleri', text: 'Katalogda gerçekten set olarak tanımlanan ürünler.', image: '/images/skincare-set.jpg', to: '/kampanyalar/set-hediye', label: 'Setleri gör' },
  { title: 'Yeni gelen keşifler', text: 'Kataloğa en son eklenen ürünlere göz at.', image: '/images/mascara.webp', to: '/kampanyalar/yeni-gelenler', label: 'Yeni ürünleri gör' },
  { title: 'Çok satanlar', text: 'Demo kataloğunda çok satan olarak işaretlenen ürünler.', image: '/images/foundation.jpg', to: '/kampanyalar/cok-satanlar', label: 'Çok satanları gör' }
]
</script>

<template>
  <section class="campaigns-page">
    <PageIntro eyebrow="LUNA BEAUTY EDIT" title="Kampanyalar ve keşifler" description="Marka, kategori ve katalog seçkilerine göz at. Kampanya fiyatı yalnızca katalogda işaretli ürünlerde geçerlidir." />
    <UiNotice v-if="error" tone="error">Kampanya ürünleri yüklenemedi. Yerel API bağlantısını kontrol et.</UiNotice>
    <div class="campaign-card-grid"><NuxtLink v-for="card in cards" :key="card.to" class="campaign-card" :to="card.to"><img :src="card.image" :alt="card.title"><span class="campaign-card__content"><small>KEŞFET</small><strong>{{ card.title }}</strong><span>{{ card.text }}</span><b>{{ card.label }} →</b></span></NuxtLink></div>
    <div class="campaign-section content-section"><div class="section-title"><div><span class="eyebrow">KATALOG FIRSATLARI</span><h2>Özel fiyatlar</h2><p>Demo kataloğunda kampanya işaretli ürünlerde %15 fiyat farkı gösterilir.</p></div></div><ProductGrid :products="products" :error="error" empty-title="Şu anda kampanya ürünü yok"/></div>
    <UiNotice>Bu bir eğitim demosudur. Marka iş birlikleri, stok ve gerçek indirim vaadi içermez.</UiNotice>
  </section>
</template>
