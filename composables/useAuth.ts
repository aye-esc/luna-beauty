import { storeToRefs } from 'pinia'
import { normalizeDemoEmail } from './useAccountStorage'

export function useAuth() {
  const store = useAuthStore()
  const { user, ready, isAuthenticated } = storeToRefs(store)
  const firebase = useNuxtApp().$firebase

  async function signIn(email: string, password: string): Promise<string | undefined> {
    if (!firebase) return 'Firebase ayarı yok. Aşağıdaki demo giriş düğmesini kullanabilirsin.'
    try {
      const { signInWithEmailAndPassword } = await import('firebase/auth')
      await signInWithEmailAndPassword(firebase.auth, normalizeDemoEmail(email), password)
      return undefined
    }
    catch (error) { return authMessage(error) }
  }

  async function register(email: string, password: string, displayName: string): Promise<string | undefined> {
    if (!firebase) return 'Firebase ayarı yok. Aşağıdaki demo kayıt düğmesini kullanabilirsin.'
    const normalizedEmail = normalizeDemoEmail(email)
    try {
      const [{ createUserWithEmailAndPassword, updateProfile }, { doc, serverTimestamp, setDoc }] = await Promise.all([import('firebase/auth'), import('firebase/firestore/lite')])
      const credential = await createUserWithEmailAndPassword(firebase.auth, normalizedEmail, password)
      await updateProfile(credential.user, { displayName })
      await setDoc(doc(firebase.db, 'users', credential.user.uid), { uid: credential.user.uid, email: normalizedEmail, displayName, createdAt: serverTimestamp() })
      store.setUser({ id: credential.user.uid, email: normalizedEmail, displayName })
      return undefined
    } catch (error) { return authMessage(error) }
  }

  function startDemoSession(email: string, displayName = ''): void {
    if (firebase) return
    const normalizedEmail = normalizeDemoEmail(email)
    const safeName = displayName.trim() || normalizedEmail.split('@')[0] || 'Demo kullanıcısı'
    const id = `demo:${normalizedEmail}`
    localStorage.setItem('luna-demo-session', JSON.stringify({ id, email: normalizedEmail, displayName: safeName }))
    store.setUser({ id, email: normalizedEmail, displayName: safeName })
  }

  async function resetPassword(email: string): Promise<string | undefined> {
    if (!firebase) return 'Firebase ayarları bulunamadı. Parola sıfırlama servisi etkin değil.'
    try {
      const { sendPasswordResetEmail } = await import('firebase/auth')
      await sendPasswordResetEmail(firebase.auth, normalizeDemoEmail(email))
      return undefined
    }
    catch (error) { return authMessage(error) }
  }

  async function logout(): Promise<void> {
    if (firebase) {
      const { signOut } = await import('firebase/auth')
      await signOut(firebase.auth)
    }
    else localStorage.removeItem('luna-demo-session')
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
