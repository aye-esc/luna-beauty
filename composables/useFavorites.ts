import { doc, getDoc, setDoc } from 'firebase/firestore'
import { storeToRefs } from 'pinia'

export function useFavorites() {
  const favorites = useFavoritesStore()
  const auth = useAuthStore()
  const { productIds, count } = storeToRefs(favorites)
  const firebase = useNuxtApp().$firebase
  onMounted(async () => {
    if (!firebase) return
    const session = useAuth()
    await session.waitForReady()
    if (!session.user.value) return
    try {
      const saved = await getDoc(doc(firebase.db, 'favorites', session.user.value.id))
      const ids: unknown = saved.data()?.productIds
      if (Array.isArray(ids) && ids.every((item) => typeof item === 'string')) favorites.setProductIds(ids)
    } catch { useToast().error('Favoriler buluttan alınamadı.') }
  })
  watch(productIds, async (ids) => {
    if (!import.meta.client) return
    localStorage.setItem('luna-favorites', JSON.stringify(ids))
    if (firebase && auth.user) await setDoc(doc(firebase.db, 'favorites', auth.user.id), { userId: auth.user.id, productIds: ids, updatedAt: new Date().toISOString() })
  }, { deep: true })
  return { productIds, count, toggle: favorites.toggle }
}
