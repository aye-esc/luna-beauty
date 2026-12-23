import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { storeToRefs } from 'pinia'

export function useAuth() {
  const store = useAuthStore()
  const { user, ready, isAuthenticated } = storeToRefs(store)
  const firebase = useNuxtApp().$firebase

  async function signIn(email: string, password: string): Promise<string | undefined> {
    if (!firebase) return 'Firebase ayarı yok. Aşağıdaki demo giriş düğmesini kullanabilirsin.'
    try { await signInWithEmailAndPassword(firebase.auth, email, password); return undefined }
    catch (error) { return authMessage(error) }
  }

  async function register(email: string, password: string, displayName: string): Promise<string | undefined> {
    if (!firebase) return 'Firebase ayarı yok. Aşağıdaki demo kayıt düğmesini kullanabilirsin.'
    try {
      const credential = await createUserWithEmailAndPassword(firebase.auth, email, password)
      await updateProfile(credential.user, { displayName })
      await setDoc(doc(firebase.db, 'users', credential.user.uid), { uid: credential.user.uid, email, displayName, createdAt: serverTimestamp() })
      store.setUser({ id: credential.user.uid, email, displayName })
      return undefined
    } catch (error) { return authMessage(error) }
  }

  function startDemoSession(email: string, displayName = ''): void {
    if (firebase) return
    const safeName = displayName.trim() || email.split('@')[0] || 'Demo kullanıcı'
    store.setUser({ id: 'demo-local', email: email.trim(), displayName: safeName })
  }

  async function resetPassword(email: string): Promise<string | undefined> {
    if (!firebase) return 'Firebase ayarları bulunamadı. Parola sıfırlama servisi etkin değil.'
    try { await sendPasswordResetEmail(firebase.auth, email); return undefined }
    catch (error) { return authMessage(error) }
  }

  async function logout(): Promise<void> {
    if (firebase) await signOut(firebase.auth)
    store.clearUser()
  }

  function waitForReady(): Promise<void> {
    if (ready.value) return Promise.resolve()
    return new Promise((resolve) => {
      const stop = watch(ready, (value) => { if (value) { stop(); resolve() } })
    })
  }

  return { user, ready, isAuthenticated, signIn, register, startDemoSession, resetPassword, logout, waitForReady }
}

function authMessage(error: unknown): string {
  if (error instanceof Error && 'code' in error && typeof error.code === 'string') {
    const code = error.code
    if (code.includes('invalid-credential')) return 'E-posta veya şifre doğru değil.'
    if (code.includes('email-already-in-use')) return 'Bu e-posta ile daha önce hesap oluşturulmuş.'
    if (code.includes('weak-password')) return 'Şifre en az 6 karakter olmalı.'
    if (code.includes('invalid-email')) return 'E-posta adresinin biçimini kontrol edin.'
    if (code.includes('too-many-requests')) return 'Çok fazla deneme yapıldı. Bir süre sonra yeniden deneyin.'
  }
  return 'İşlem tamamlanamadı. Firebase yapılandırmasını ve bağlantıyı kontrol edin.'
}
