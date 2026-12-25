<script setup lang="ts">
import type { Review } from '~/types/catalog'
import { readAccountData, writeAccountData } from '~/composables/useAccountStorage'

const props = defineProps<{ productId: string; averageRating: number; reviewCount: number }>()
const auth = useAuth()
const reviewActions = useReviewActions()
const firebase = useNuxtApp().$firebase
const rating = ref(5)
const title = ref('')
const body = ref('')
const reviews = ref<Review[]>([])
const error = ref('')
const notice = ref('')
const pending = ref(false)
const submitting = ref(false)
let requestVersion = 0

async function loadReviews(): Promise<void> {
  const version = ++requestVersion
  const userId = auth.user.value?.id
  reviews.value = []
  error.value = ''
  pending.value = true
  try {
    if (firebase && userId) {
      const [{ collection, getDocs, query, where }, { Timestamp }] = await Promise.all([
        import('firebase/firestore/lite'), import('firebase/firestore/lite')
      ])
      const result = await getDocs(query(collection(firebase.db, 'reviews'), where('productId', '==', props.productId), where('userId', '==', userId)))
      if (version !== requestVersion) return
      reviews.value = result.docs.map((item) => {
        const value = item.data()
        const createdAt = value.createdAt instanceof Timestamp ? value.createdAt.toDate().toISOString() : String(value.createdAt ?? '')
        return { id: item.id, ...value, createdAt } as Review
      }).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      return
    }
    if (userId) reviews.value = readAccountData<Review[]>(userId, 'reviews', []).filter((item) => item.productId === props.productId)
  } catch {
    if (version === requestVersion) error.value = 'Ürün yorumları alınamadı. Daha sonra yeniden deneyin.'
  } finally {
    if (version === requestVersion) pending.value = false
  }
}

onMounted(async () => {
  await auth.waitForReady()
  await loadReviews()
})
watch(() => [props.productId, auth.user.value?.id ?? ''], () => {
  if (import.meta.client && auth.ready.value) void loadReviews()
})

async function submit(): Promise<void> {
  const user = auth.user.value
  if (!user) { error.value = 'Yorum yazmak için önce giriş yap.'; return }
  const cleanTitle = title.value.trim()
  const cleanBody = body.value.trim()
  if (cleanTitle.length < 3 || cleanBody.length < 10) {
    error.value = 'Başlık en az 3, yorum en az 10 karakter olmalı.'
    return
  }

  submitting.value = true
  error.value = ''
  notice.value = ''
  const createdAt = new Date().toISOString()
  const review: Review = {
    id: `review-${crypto.randomUUID()}`,
    productId: props.productId,
    userId: user.id,
    rating: rating.value,
    title: cleanTitle,
    body: cleanBody,
    createdAt
  }
  try {
    if (firebase) {
      const { addDoc, collection, serverTimestamp } = await import('firebase/firestore/lite')
      const created = await addDoc(collection(firebase.db, 'reviews'), {
        productId: review.productId, userId: review.userId, rating: review.rating,
        title: review.title, body: review.body, createdAt: serverTimestamp()
      })
      review.id = created.id
    } else {
      const saved = readAccountData<Review[]>(user.id, 'reviews', [])
      writeAccountData(user.id, 'reviews', [...saved, review])
      notice.value = 'Demo yorumu bu hesabın tarayıcı depolamasında saklandı; başka hesaplarla paylaşılmaz.'
    }
    reviews.value = [review, ...reviews.value]
    title.value = ''
    body.value = ''
  } catch {
    error.value = 'Yorum kaydedilemedi. Firebase bağlantısını ve güvenlik kurallarını kontrol edin.'
  } finally {
    submitting.value = false
  }
}

async function remove(review: Review): Promise<void> {
  const result = await reviewActions.remove(review)
  if (result === 'removed') reviews.value = reviews.value.filter((item) => item.id !== review.id)
  else if (result === 'failed') error.value = 'Yorum silinemedi. Bağlantıyı ve hesap erişimini kontrol edin.'
}
</script>

<template>
  <section class="product-reviews content-section" aria-labelledby="product-reviews-title">
    <div class="section-title">
      <div><span class="eyebrow">ÜRÜN DENEYİMLERİ</span><h2 id="product-reviews-title">Yorumlar ve değerlendirmeler</h2></div>
      <p aria-label="Katalog puan özeti">{{ averageRating.toFixed(1) }} / 5 · {{ reviewCount }} değerlendirme</p>
    </div>
    <UiNotice v-if="!firebase">Demo yorumları yalnızca giriş yapan demo hesabının bu tarayıcıda saklanır.</UiNotice>
    <UiLoading v-if="pending" />
    <UiNotice v-else-if="error && !reviews.length" tone="error">{{ error }}</UiNotice>
    <UiEmptyState v-else-if="!reviews.length" title="Henüz yazılı yorum yok" description="Bu katalogdaki puan özeti örnek veridir. Giriş yaparak ilk demo yorumunu ekleyebilirsin." />
    <div v-else class="review-list">
      <article v-for="review in reviews" :key="review.id" class="review-card">
        <UiRating :rating="review.rating" />
        <h3>{{ review.title }}</h3>
        <p>{{ review.body }}</p>
        <small>{{ new Date(review.createdAt).toLocaleDateString('tr-TR') }}</small>
        <button type="button" class="review-delete" :disabled="reviewActions.deletingId.value === review.id" @click="remove(review)">{{ reviewActions.deletingId.value === review.id ? 'Siliniyor…' : 'Yorumumu sil' }}</button>
      </article>
    </div>
    <form class="form-card review-form" @submit.prevent="submit">
      <h3>Deneyimini paylaş</h3>
      <p v-if="!auth.user.value">Yorum göndermek için <NuxtLink to="/giris">giriş yap</NuxtLink>.</p>
      <label class="field"><span>Puan</span><select v-model.number="rating"><option v-for="value in [5, 4, 3, 2, 1]" :key="value" :value="value">{{ value }} / 5</option></select></label>
      <FormField v-model="title" label="Yorum başlığı" required />
      <label class="field"><span>Yorum</span><textarea v-model="body" minlength="10" maxlength="1200" required rows="4" /></label>
      <UiNotice v-if="error" tone="error">{{ error }}</UiNotice>
      <UiNotice v-if="notice" tone="success">{{ notice }}</UiNotice>
      <UiButton type="submit" :disabled="submitting || !auth.user.value">{{ submitting ? 'Kaydediliyor…' : 'Yorumu gönder' }}</UiButton>
    </form>
  </section>
</template>
