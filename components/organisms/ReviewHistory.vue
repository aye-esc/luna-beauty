<script setup lang="ts">
import type { Review } from '~/types/catalog'
import { readAccountData } from '~/composables/useAccountStorage'

const auth = useAuth()
const reviewActions = useReviewActions()
const firebase = useNuxtApp().$firebase
const reviews = ref<Review[]>([])
const pending = ref(true)
const error = ref('')
let requestVersion = 0

async function load(): Promise<void> {
  const version = ++requestVersion
  const userId = auth.user.value?.id
  reviews.value = []
  error.value = ''
  if (!userId) { pending.value = false; return }
  pending.value = true
  try {
    if (firebase) {
      const { collection, getDocs, query, where, Timestamp } = await import('firebase/firestore/lite')
      const result = await getDocs(query(collection(firebase.db, 'reviews'), where('userId', '==', userId)))
      if (version !== requestVersion || auth.user.value?.id !== userId) return
      reviews.value = result.docs.map((item) => {
        const value = item.data()
        const createdAt = value.createdAt instanceof Timestamp ? value.createdAt.toDate().toISOString() : String(value.createdAt ?? '')
        return { id: item.id, ...value, createdAt } as Review
      }).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    } else {
      reviews.value = readAccountData<Review[]>(userId, 'reviews', []).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    }
  } catch {
    if (version === requestVersion) error.value = 'Yorum geçmişin alınamadı. Daha sonra yeniden dene.'
  } finally {
    if (version === requestVersion) pending.value = false
  }
}

onMounted(async () => { await auth.waitForReady(); await load() })
watch(() => auth.user.value?.id ?? '', () => { if (import.meta.client && auth.ready.value) void load() })

async function remove(review: Review): Promise<void> {
  const result = await reviewActions.remove(review)
  if (result === 'removed') reviews.value = reviews.value.filter((item) => item.id !== review.id)
  else if (result === 'failed') error.value = 'Yorum silinemedi. Bağlantıyı ve hesap erişimini kontrol edin.'
}
</script>

<template>
  <UiLoading v-if="pending" />
  <UiNotice v-else-if="error" tone="error">{{ error }}</UiNotice>
  <UiEmptyState v-else-if="!reviews.length" title="Henüz yorumun yok" description="Ürün sayfasında bir demo yorumu paylaşabilirsin." />
  <div v-else class="review-list">
    <article v-for="review in reviews" :key="review.id" class="review-card">
      <NuxtLink :to="`/urun/${review.productId}`">Ürünü görüntüle →</NuxtLink>
      <UiRating :rating="review.rating" />
      <h3>{{ review.title }}</h3>
      <p>{{ review.body }}</p>
      <small>{{ new Date(review.createdAt).toLocaleDateString('tr-TR') }}</small>
      <button type="button" class="review-delete" :disabled="reviewActions.deletingId.value === review.id" @click="remove(review)">{{ reviewActions.deletingId.value === review.id ? 'Siliniyor…' : 'Yorumu sil' }}</button>
    </article>
  </div>
</template>
