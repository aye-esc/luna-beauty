import type { Auth } from 'firebase/auth'
import type { Firestore } from 'firebase/firestore/lite'
import type { FirebaseApp } from 'firebase/app'

export interface FirebaseClient {
  app: FirebaseApp
  auth: Auth
  db: Firestore
}

declare module '#app' {
  interface NuxtApp { $firebase: FirebaseClient | null }
}

declare module 'vue' {
  interface ComponentCustomProperties { $firebase: FirebaseClient | null }
}

export {}
