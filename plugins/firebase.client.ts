import type { FirebaseClient } from '~/types/firebase'

interface FirebaseRuntimeConfig {
  apiKey: string
  authDomain: string
  projectId: string
  storageBucket: string
  messagingSenderId: string
  appId: string
}

export default defineNuxtPlugin(async (nuxtApp) => {
  const config = useRuntimeConfig().public.firebase as FirebaseRuntimeConfig
  const required = [config.apiKey, config.authDomain, config.projectId, config.appId]
  if (required.some((value) => !value)) {
    useAuthStore().setReady()
    nuxtApp.provide('firebase', null)
    return
  }

  const [appModule, authModule, firestoreModule] = await Promise.all([
    import('firebase/app'), import('firebase/auth'), import('firebase/firestore/lite')
  ])
  const app = appModule.getApps().length ? appModule.getApp() : appModule.initializeApp({
    apiKey: String(config.apiKey),
    authDomain: String(config.authDomain),
    projectId: String(config.projectId),
    storageBucket: String(config.storageBucket),
    messagingSenderId: String(config.messagingSenderId),
    appId: String(config.appId)
  })
  const firebase: FirebaseClient = {
    app,
    auth: authModule.getAuth(app),
    db: firestoreModule.getFirestore(app)
  }
  authModule.onAuthStateChanged(firebase.auth, (user) => {
    useAuthStore().setUser(user ? { id: user.uid, email: user.email ?? '', displayName: user.displayName } : null)
  })
  nuxtApp.provide('firebase', firebase)
})
