import type { Review } from '~/types/catalog'
import { readAccountData, writeAccountData } from '~/composables/useAccountStorage'

export type ReviewRemovalResult = 'removed' | 'cancelled' | 'forbidden' | 'failed'

export function useReviewActions() {
  const auth = useAuth()
  const firebase = useNuxtApp().$firebase
  const deletingId = ref('')

  async function remove(review: Review): Promise<ReviewRemovalResult> {
    const userId = auth.user.value?.id
    if (!userId || review.userId !== userId) return 'forbidden'
    if (!import.meta.client || !globalThis.confirm('Bu yorumu silmek istediğine emin misin?')) return 'cancelled'

    deletingId.value = review.id
    try {
      if (firebase) {
        const { deleteDoc, doc } = await import('firebase/firestore/lite')
        await deleteDoc(doc(firebase.db, 'reviews', review.id))
      } else {
        const reviews = readAccountData<Review[]>(userId, 'reviews', [])
        writeAccountData(userId, 'reviews', reviews.filter((item) => item.id !== review.id || item.userId !== userId))
      }
      return 'removed'
    } catch {
      return 'failed'
    } finally {
      deletingId.value = ''
    }
  }

  return { deletingId, remove }
}
