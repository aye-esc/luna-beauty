import { storeToRefs } from 'pinia'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import type { Product } from '~/types/catalog'

export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()
  const auth = useAuthStore()
  const { lines, itemCount, subtotal } = storeToRefs(cart)
  const firebase = useNuxtApp().$firebase
  onMounted(async () => {
    if (!firebase) return
    if (auth.ready === false) await useAuth().waitForReady()
    if (!auth.user || cart.lines.length) return
    try {
      const saved = await getDoc(doc(firebase.db, 'carts', auth.user.id))
      const value: unknown = saved.data()?.items
      if (saved.exists() && Array.isArray(value)) cart.restore(value as CartLine[])
    } catch { ui.toast('Bulut sepeti alınamadı; bu cihazdaki sepet korunuyor.', 'error') }
  })
  watch(lines, async (value) => {
    if (!firebase || !auth.user) return
    try { await setDoc(doc(firebase.db, 'carts', auth.user.id), { userId: auth.user.id, items: value, updatedAt: serverTimestamp() }) }
    catch { ui.toast('Sepet buluta kaydedilemedi.', 'error') }
  }, { deep: true })
  onMounted(() => {
    const saved = localStorage.getItem('luna-cart')
    if (!saved) return
    try { const parsed: unknown = JSON.parse(saved); if (Array.isArray(parsed)) cart.restore(parsed as CartLine[]) }
    catch { localStorage.removeItem('luna-cart') }
  })
  watch(lines, (value) => { if (import.meta.client) localStorage.setItem('luna-cart', JSON.stringify(value)) }, { deep: true })
  function add(product: Product) { cart.add(product); ui.toast(`${product.name} sepete eklendi.`, 'success') }
  return { lines, itemCount, subtotal, add, remove: cart.remove, setQuantity: cart.setQuantity, clear: cart.clear }
}
