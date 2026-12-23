export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuth()
  await auth.waitForReady()
  if (!auth.isAuthenticated.value) return navigateTo({ path: '/giris', query: { next: to.fullPath } })
})
