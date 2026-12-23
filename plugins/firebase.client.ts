import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth, onAuthStateChanged } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import type { FirebaseClient } from '~/types/firebase'

interface FirebaseRuntimeConfig {
  apiKey: string
  authDomain: string
  projectId: string
  storageBucket: string
  messagingSenderId: string
  appId: string
}

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig().public.firebase as FirebaseRuntimeConfig
  const required = [config.apiKey, config.authDomain, config.projectId, config.appId]
  if (required.some((value) => !value)) {
    useAuthStore().setReady()
    nuxtApp.provide('firebase', null)
    return
  }

  const app = getApps().length ? getApp() : initializeApp({
    apiKey: String(config.apiKey),
    authDomain: String(config.authDomain),
    projectId: String(config.projectId),
    storageBucket: String(config.storageBucket),
    messagingSenderId: String(config.messagingSenderId),
    appId: String(config.appId)
  })
  const firebase: FirebaseClient = { app, auth: getAuth(app), db: getFirestore(app) }
  const authStore = useAuthStore()
  onAuthStateChanged(firebase.auth, (user) => {
    authStore.setUser(user ? { id: user.uid, email: user.email ?? '', displayName: user.displayName } : null)
  })
  nuxtApp.provide('firebase', firebase)
})
