import { watch } from 'vue'
import { normalizeDemoEmail, readAccountData, writeAccountData } from '~/composables/useAccountStorage'

export default defineNuxtPlugin(() => {
  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const catalog = useCatalogStore()
  const firebase = useNuxtApp().$firebase
  let activeScope = ''
  let restoring = true
  let ready = false

  const currentScope = () => auth.user?.id ?? 'guest'
  const restoreScope = (scope: string) => {
    restoring = true
    cart.restore(firebase ? [] : readAccountData(scope, 'cart', []))
    favorites.setProductIds(firebase ? [] : readAccountData(scope, 'favorites', []))
    catalog.setRecentProductIds(readAccountData(scope, 'recent', []))
    activeScope = scope
    queueMicrotask(() => { restoring = false })
  }

  const savedSession = localStorage.getItem('luna-demo-session')
  if (!firebase && savedSession) {
    try {
      const value: unknown = JSON.parse(savedSession)
      if (value && typeof value === 'object' && 'id' in value && 'email' in value && 'displayName' in value
        && typeof value.id === 'string' && typeof value.email === 'string'
        && value.id === `demo:${normalizeDemoEmail(value.email)}`) {
        const email = normalizeDemoEmail(value.email)
        auth.setUser({ id: `demo:${email}`, email, displayName: typeof value.displayName === 'string' ? value.displayName : null })
      }
    } catch { localStorage.removeItem('luna-demo-session') }
  }
  if (!firebase && !auth.ready) auth.setReady()
  restoreScope(currentScope())
  ready = true

  watch(currentScope, (scope) => {
    if (scope !== activeScope) restoreScope(scope)
  })
  watch(() => cart.lines, (lines) => { if (ready && !restoring && !firebase) writeAccountData(activeScope, 'cart', lines) }, { deep: true })
  watch(() => favorites.productIds, (ids) => { if (ready && !restoring && !firebase) writeAccountData(activeScope, 'favorites', ids) }, { deep: true })
  watch(() => catalog.recentProductIds, (ids) => { if (ready && !restoring) writeAccountData(activeScope, 'recent', ids) }, { deep: true })
})
