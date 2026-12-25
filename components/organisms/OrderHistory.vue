<script setup lang="ts">
import type { Order } from '~/types/catalog'
import { readAccountData } from '~/composables/useAccountStorage'

const auth = useAuth()
const firebase = useNuxtApp().$firebase
const orders = ref<Order[]>([])
const error = ref('')
const busy = ref(false)
let loadVersion = 0

async function loadOrders(userId: string): Promise<void> {
  const version = ++loadVersion
  orders.value = []
  error.value = ''
  if (!firebase) {
    orders.value = readAccountData<Order[]>(userId, 'orders', [])
      .filter((order) => order.userId === userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    return
  }
  busy.value = true
  try {
    const { collection, getDocs, query, Timestamp, where } = await import('firebase/firestore/lite')
    const result = await getDocs(query(collection(firebase.db, 'orders'), where('userId', '==', userId)))
    if (version !== loadVersion || auth.user.value?.id !== userId) return
    orders.value = result.docs.map((item) => {
      const data = item.data()
      const createdAt = data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : String(data.createdAt ?? '')
      return { id: item.id, ...data, createdAt } as Order
    })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  } catch {
    if (version === loadVersion) error.value = 'Siparişler alınamadı. Firestore ayarlarını kontrol edin.'
  } finally {
    if (version === loadVersion) busy.value = false
  }
}

onMounted(async () => {
  await auth.waitForReady()
  if (auth.user.value) await loadOrders(auth.user.value.id)
})
watch(() => auth.user.value?.id ?? '', (userId) => {
  if (!import.meta.client || !auth.ready.value) return
  if (userId) void loadOrders(userId)
  else { ++loadVersion; orders.value = []; busy.value = false; error.value = '' }
})
const format = (value: number) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(value)
</script>

<template>
  <UiNotice v-if="!firebase">Demo siparişleri bu cihazda ve yalnızca bu demo hesabında saklanır. Firebase'e gönderilmez.</UiNotice>
  <UiNotice v-if="error" tone="error">{{ error }}</UiNotice>
  <UiLoading v-if="busy" />
  <div v-else-if="orders.length" class="order-list">
    <article v-for="order in orders" :key="order.id" class="order-card">
      <div><strong>Sipariş {{ order.id.slice(0, 8) }}</strong><small>{{ new Date(order.createdAt).toLocaleDateString('tr-TR') }} · {{ order.status }}</small></div>
      <span>{{ format(order.total ?? (order.subtotal + (order.shippingCost ?? 0))) }}</span>
      <NuxtLink :to="`/hesabim/siparislerim/${encodeURIComponent(order.id)}`">Detay →</NuxtLink>
    </article>
  </div>
  <UiEmptyState v-else title="Kayıtlı sipariş bulunmuyor" description="Bu hesapta henüz sipariş yok." />
</template>
