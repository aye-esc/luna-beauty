export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server || !useNuxtApp().$firebase) return
  const auth = useAuth()
  await auth.waitForReady()
  if (auth.isAuthenticated.value) return navigateTo('/hesabim/profil')
})
