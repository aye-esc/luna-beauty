import { storeToRefs } from 'pinia'
import type { Product } from '~/types/catalog'
import type { CartLine } from '~/stores/cart'

export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()
  const auth = useAuthStore()
  const { lines, itemCount, subtotal } = storeToRefs(cart)
  const firebase = useNuxtApp().$firebase
  let loadedUid = ''
  let loadVersion = 0

  if (firebase) {
    watch(() => auth.user?.id ?? '', async (uid) => {
      const version = ++loadVersion
      loadedUid = ''
      if (!uid) return
      cart.clearCart()
      try {
        const { doc, getDoc } = await import('firebase/firestore/lite')
        const saved = await getDoc(doc(firebase.db, 'carts', uid))
        if (version !== loadVersion || auth.user?.id !== uid) return
        const value: unknown = saved.data()?.items
        cart.restore(Array.isArray(value) ? value as CartLine[] : [])
        loadedUid = uid
      } catch { ui.toast('Bulut sepeti alınamadı.', 'error') }
    }, { immediate: true })

    watch(lines, async (value) => {
      const uid = auth.user?.id
      if (!uid || uid !== loadedUid) return
      try {
        const { doc, serverTimestamp, setDoc } = await import('firebase/firestore/lite')
        await setDoc(doc(firebase.db, 'carts', uid), { userId: uid, items: value, updatedAt: serverTimestamp() })
      }
      catch { ui.toast('Sepet buluta kaydedilemedi.', 'error') }
    }, { deep: true })
  }

  function add(product: Product) { cart.add(product); ui.toast(`${product.name} sepete eklendi.`, 'success') }
  return { lines, itemCount, subtotal, add, remove: cart.remove, setQuantity: cart.setQuantity, clearCart: cart.clearCart }
}
