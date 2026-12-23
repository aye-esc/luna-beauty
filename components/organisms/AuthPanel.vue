<script setup lang="ts">
const props = defineProps<{ mode: 'login' | 'register' | 'reset' }>()
const auth = useAuth()
const validation = useFormValidation()
const email = ref('')
const password = ref('')
const name = ref('')
const message = ref('')
const error = ref('')
const busy = ref(false)
const demoMode = computed(() => !useNuxtApp().$firebase)

async function submit(): Promise<void> {
  error.value = validation.validateEmail(email.value) ?? ''
  if (props.mode !== 'reset') error.value ||= validation.validatePassword(password.value) ?? ''
  if (props.mode === 'register') error.value ||= validation.validateRequired(name.value, 'Ad soyad') ?? ''
  if (error.value) return

  busy.value = true
  message.value = ''
  try {
    if (demoMode.value && props.mode !== 'reset') {
      auth.startDemoSession(email.value, props.mode === 'register' ? name.value : '')
      message.value = props.mode === 'register'
        ? 'Demo profili açıldı. Gerçek hesap oluşturulmadı ve Firebase’e veri gönderilmedi.'
        : 'Demo oturumu açıldı. Firebase’e bağlanmadı ve gerçek giriş yapılmadı.'
      await navigateTo(typeof useRoute().query.next === 'string' ? String(useRoute().query.next) : '/hesabim/profil')
      return
    }

    const result = props.mode === 'login'
      ? await auth.signIn(email.value, password.value)
      : props.mode === 'register'
        ? await auth.register(email.value, password.value, name.value.trim())
        : await auth.resetPassword(email.value)
    if (result) error.value = result
    else if (props.mode === 'reset') message.value = 'Parola sıfırlama isteği gönderildi. E-posta kutunu kontrol et.'
    else await navigateTo(typeof useRoute().query.next === 'string' ? String(useRoute().query.next) : '/hesabim/profil')
  } catch {
    error.value = 'İşlem tamamlanamadı. Bilgileri ve bağlantıyı kontrol edin.'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <form class="form-card auth-card" @submit.prevent="submit">
    <UiSectionTitle
      :title="mode === 'login' ? 'Tekrar hoş geldin' : mode === 'register' ? 'Luna’ya katıl' : 'Şifreni yenile'"
      :subtitle="demoMode ? 'Demo modu: bu cihazda geçici bir profil açılır; Firebase hesabı oluşturulmaz.' : 'E-posta ve şifrenle güvenli hesabını yönet.'"
    />
    <FormField v-if="mode === 'register'" v-model="name" label="Ad soyad" required />
    <FormField v-model="email" label="E-posta" type="email" required />
    <FormField v-if="mode !== 'reset'" v-model="password" label="Şifre" type="password" required />
    <UiNotice v-if="error" tone="error">{{ error }}</UiNotice>
    <UiNotice v-if="message" tone="success">{{ message }}</UiNotice>
    <UiButton type="submit" :disabled="busy">
      {{ busy ? 'İşleniyor…' : demoMode && mode !== 'reset' ? (mode === 'login' ? 'Demo oturumu aç' : 'Demo profili oluştur') : mode === 'login' ? 'Giriş yap' : mode === 'register' ? 'Hesap oluştur' : 'Yenileme bağlantısı iste' }}
    </UiButton>
    <div class="auth-links">
      <NuxtLink v-if="mode !== 'reset'" to="/sifremi-unuttum">Şifremi unuttum</NuxtLink>
      <NuxtLink v-if="mode !== 'login'" to="/giris">Giriş yap</NuxtLink>
      <NuxtLink v-if="mode !== 'register'" to="/kayit">Yeni hesap oluştur</NuxtLink>
    </div>
  </form>
</template>
