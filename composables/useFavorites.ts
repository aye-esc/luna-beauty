import { storeToRefs } from 'pinia'

export function useFavorites() {
  const favorites = useFavoritesStore()
  const auth = useAuthStore()
  const { productIds, count } = storeToRefs(favorites)
  const firebase = useNuxtApp().$firebase
  let loadedUid = ''
  let loadVersion = 0

  if (firebase) {
    watch(() => auth.user?.id ?? '', async (uid) => {
      const version = ++loadVersion
      loadedUid = ''
      if (!uid) return
      favorites.setProductIds([])
      try {
        const { doc, getDoc } = await import('firebase/firestore/lite')
        const saved = await getDoc(doc(firebase.db, 'favorites', uid))
        if (version !== loadVersion || auth.user?.id !== uid) return
        const ids: unknown = saved.data()?.productIds
        favorites.setProductIds(Array.isArray(ids) && ids.every((item) => typeof item === 'string') ? ids : [])
        loadedUid = uid
      } catch { useToast().error('Favoriler buluttan alınamadı.') }
    }, { immediate: true })

    watch(productIds, async (ids) => {
      const uid = auth.user?.id
      if (!uid || uid !== loadedUid) return
      try {
        const { doc, setDoc } = await import('firebase/firestore/lite')
        await setDoc(doc(firebase.db, 'favorites', uid), { userId: uid, productIds: ids, updatedAt: new Date().toISOString() })
      }
      catch { useToast().error('Favoriler buluta kaydedilemedi.') }
    }, { deep: true })
  }

  return { productIds, count, toggle: favorites.toggle }
}
