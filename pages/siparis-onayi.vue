<script setup lang="ts">
definePageMeta({ layout: 'checkout' })
usePageSeo('Sipariş onayı', 'Demo sipariş özetini görüntüle.')
interface DemoOrder { name: string; email: string; total: number; count: number; address?: { fullName: string; line: string; district: string; city: string; postalCode: string }; stored?: boolean }
const order = ref<DemoOrder | null>(null)
const auth = useAuth()
onMounted(() => {
  const userId = auth.user.value?.id ?? 'guest'
  const key = `luna:order-confirmation:${encodeURIComponent(userId)}`
  const raw = sessionStorage.getItem(key)
  if (!raw) return
  try { order.value = JSON.parse(raw) as DemoOrder; sessionStorage.removeItem(key) }
  catch { order.value = null }
})
const total = computed(() => order.value
  ? new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(order.value.total)
  : '')
</script>
<template>
  <div class="confirmation-card">
    <UiBadge tone="dark">DEMO</UiBadge><span class="confirmation-mark">✓</span>
    <h1>{{ order ? 'Demo siparişin hazır' : 'Sipariş bilgisi bulunamadı' }}</h1>
    <p v-if="order">Merhaba {{ order.name }}, {{ order.count }} ürünlük demo sipariş özeti bu oturum için gösterildi. Gerçek ödeme alınmadı.</p>
    <p v-else>Bir demo siparişi tamamladığında özet burada görünür. Sepetinden başlayabilirsin.</p>
    <UiNotice v-if="order">Toplam {{ total }} · {{ order.stored ? 'Sipariş özeti Firebase hesabına kaydedildi.' : 'Sipariş özeti sadece bu oturumda gösteriliyor.' }}</UiNotice>
    <div v-if="order?.address" class="confirmation-address"><strong>Teslimat bilgileri</strong><span>{{ order.address.fullName }}</span><span>{{ order.address.line }}</span><span>{{ order.address.district }}, {{ order.address.city }} {{ order.address.postalCode }}</span></div>
    <NuxtLink class="button button--solid" to="/">Mağazaya dön</NuxtLink>
  </div>
</template>
