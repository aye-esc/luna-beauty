export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  if (useCartStore().itemCount < 1) return navigateTo('/sepet')
})
