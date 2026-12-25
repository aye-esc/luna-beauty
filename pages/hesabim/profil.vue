<script setup lang="ts">
const auth = useAuth()
const firebase = useNuxtApp().$firebase
const storedName = ref('')
let profileRequestVersion = 0

const fullName = computed(() => auth.user.value?.displayName?.trim() || storedName.value)

async function loadProfileName(): Promise<void> {
  const version = ++profileRequestVersion
  storedName.value = ''
  await auth.waitForReady()
  const user = auth.user.value
  if (!user || user.id.startsWith('demo:') || user.displayName?.trim() || !firebase) return

  try {
    const { doc, getDoc } = await import('firebase/firestore/lite')
    const snapshot = await getDoc(doc(firebase.db, 'users', user.id))
    if (version !== profileRequestVersion || auth.user.value?.id !== user.id) return
    const profile = snapshot.data()
    const names = [profile?.firstName, profile?.lastName].filter((value): value is string => typeof value === 'string' && value.trim().length > 0)
    storedName.value = typeof profile?.displayName === 'string' && profile.displayName.trim()
      ? profile.displayName.trim()
      : names.join(' ')
  } catch {
    // Auth displayName remains the primary profile source; missing Firestore data is non-fatal.
  }
}

watch(() => auth.user.value?.id ?? '', () => { void loadProfileName() }, { immediate: true })
</script>

<template>
  <AccountPanel title="Profil bilgileri" description="Hesap alanı demo veya Firebase oturumunu gösterir.">
    <div class="guest-profile">
      <UiAvatar :name="fullName || auth.user.value?.email || 'Demo ziyaretçi'" />
      <div>
        <p><strong>Ad soyad</strong><br>{{ fullName || 'Kayıtlı değil' }}</p>
        <p><strong>E-posta</strong><br>{{ auth.user.value?.email || 'Misafir görünümü' }}</p>
      </div>
    </div>
    <UiNotice v-if="auth.user.value?.id.startsWith('demo:')">Demo profili bu cihazda hesaba özel bir kimlikle saklanır. Firebase’e kaydedilmedi.</UiNotice>
    <UiNotice v-else-if="!auth.user.value && !useNuxtApp().$firebase">Firebase ayarı yok. Giriş yapmadan profil verisi gösterilmez.</UiNotice>
    <UiButton v-if="auth.user.value" variant="outline" @click="auth.logout()">Çıkış yap</UiButton>
    <NuxtLink v-else class="button button--outline" to="/giris">Giriş sayfasını aç</NuxtLink>
  </AccountPanel>
</template>
