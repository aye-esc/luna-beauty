export default defineNuxtPlugin((nuxtApp) => {
  useAuthStore().setReady()
  nuxtApp.provide('firebase', null)
})
