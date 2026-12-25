<script setup lang="ts">
import type { Order } from '~/types/catalog'
import { readAccountData } from '~/composables/useAccountStorage'

definePageMeta({ layout: 'account', middleware: ['auth'] })
const route = useRoute()
const auth = useAuth()
const firebase = useNuxtApp().$firebase
const order = ref<Order | null>(null)
const error = ref('')
const pending = ref(true)
let loadVersion = 0

async function loadOrder(): Promise<void> {
  const version = ++loadVersion
  order.value = null
  error.value = ''
  pending.value = true
  try {
    await auth.waitForReady()
    const userId = auth.user.value?.id
    if (!userId) return
    const orderId = String(route.params.id)
    if (!firebase) {
      order.value = readAccountData<Order[]>(userId, 'orders', [])
        .find((item) => item.id === orderId && item.userId === userId) ?? null
      return
    }
    const { doc, getDoc, Timestamp } = await import('firebase/firestore/lite')
    const result = await getDoc(doc(firebase.db, 'orders', orderId))
    if (version !== loadVersion || auth.user.value?.id !== userId) return
    if (result.exists()) {
      const data = result.data()
      const createdAt = data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : String(data.createdAt ?? '')
      const value = { id: result.id, ...data, createdAt } as Order
      if (value.userId === userId) order.value = value
    }
  } catch { if (version === loadVersion) error.value = 'Sipariş detayı alınamadı.' }
  finally { if (version === loadVersion) pending.value = false }
}

onMounted(() => { void loadOrder() })
watch(() => auth.user.value?.id ?? '', () => { if (import.meta.client && auth.ready.value) void loadOrder() })
const formatPrice = (value: number) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(value)
const total = computed(() => order.value ? formatPrice(order.value.total ?? (order.value.subtotal + (order.value.shippingCost ?? 0))) : '')
const orderDate = computed(() => order.value ? new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeStyle: 'short' }).format(new Date(order.value.createdAt)) : '')
</script>

<template>
  <AccountPanel title="Sipariş detayı" description="Bu hesapla ilişkili sipariş bilgisi.">
    <UiNotice v-if="error" tone="error">{{ error }}</UiNotice>
    <UiLoading v-else-if="pending" />
    <UiEmptyState v-else-if="!order" title="Sipariş bulunamadı" description="Bu sipariş mevcut hesapta bulunamadı." />
    <template v-else>
      <div class="order-detail-heading"><div><UiBadge>{{ order.status }}</UiBadge><h2>Sipariş {{ order.id }}</h2><p>{{ orderDate }}</p></div></div>
      <section class="order-detail-address"><h3>Teslimat adresi</h3><strong>{{ order.address.fullName }}</strong><p>{{ order.address.line }}</p><p>{{ order.address.district }}, {{ order.address.city }} {{ order.address.postalCode }}</p><p>{{ order.address.phone }}</p></section>
      <section class="order-detail-items"><h3>Ürünler ({{ order.items.length }})</h3><div v-for="line in order.items" :key="line.product.id" class="order-detail-item"><CartItem :line="line" readonly /><OrderRow label="Ürün toplamı" :value="formatPrice(line.product.price * line.quantity)" /></div></section>
      <section class="order-detail-summary"><OrderRow label="Ara toplam" :value="formatPrice(order.subtotal)" /><OrderRow label="Kargo" :value="formatPrice(order.shippingCost ?? 0)" /><OrderRow label="Toplam" :value="total" /></section>
    </template>
  </AccountPanel>
</template>
