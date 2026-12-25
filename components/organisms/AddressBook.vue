<script setup lang="ts">
import type { Address } from '~/types/catalog'
import { readAccountData, writeAccountData } from '~/composables/useAccountStorage'

const auth = useAuth()
const firebase = useNuxtApp().$firebase
const validation = useFormValidation()
const addresses = ref<Address[]>([])
const open = ref(false)
const editingId = ref('')
const error = ref('')
const fullName = ref('')
const phone = ref('')
const city = ref('')
const district = ref('')
const line = ref('')
const postalCode = ref('')
let loadVersion = 0

async function loadAddresses(userId: string): Promise<void> {
  const version = ++loadVersion
  addresses.value = []
  error.value = ''
  open.value = false
  resetForm()
  if (!firebase) {
    addresses.value = readAccountData(userId, 'addresses', [])
    return
  }
  try {
    const { collection, getDocs, query, where } = await import('firebase/firestore/lite')
    const result = await getDocs(query(collection(firebase.db, 'addresses'), where('userId', '==', userId)))
    if (version !== loadVersion || auth.user.value?.id !== userId) return
    addresses.value = result.docs.map((item) => ({ id: item.id, ...item.data() }) as Address)
  } catch {
    if (version === loadVersion) error.value = 'Adresler alınamadı. Firestore kurallarını ve bağlantıyı kontrol edin.'
  }
}

onMounted(async () => {
  await auth.waitForReady()
  if (auth.user.value) await loadAddresses(auth.user.value.id)
})
watch(() => auth.user.value?.id ?? '', (userId) => {
  if (import.meta.client && auth.ready.value) {
    if (userId) void loadAddresses(userId)
    else { ++loadVersion; addresses.value = []; open.value = false; resetForm() }
  }
})

function resetForm(): void {
  editingId.value = ''
  fullName.value = ''; phone.value = ''; city.value = ''; district.value = ''; line.value = ''; postalCode.value = ''
  error.value = ''
}

function createAddress(): void { resetForm(); open.value = true }
function editAddress(address: Address): void {
  editingId.value = address.id
  fullName.value = address.fullName; phone.value = address.phone; city.value = address.city
  district.value = address.district; line.value = address.line; postalCode.value = address.postalCode
  error.value = ''; open.value = true
}

async function save(): Promise<void> {
  error.value = validation.validateRequired(fullName.value, 'Ad soyad')
    ?? validation.validateAddress(line.value)
    ?? validation.validateRequired(city.value, 'Şehir')
    ?? validation.validateRequired(district.value, 'İlçe')
    ?? validation.validatePostalCode(postalCode.value)
    ?? (!/^[0-9+()\s-]{10,}$/.test(phone.value) ? 'Geçerli bir telefon numarası girin.' : undefined)
    ?? ''
  if (error.value) return
  const userId = auth.user.value?.id
  if (!userId) { error.value = 'Adres kaydetmek için önce hesabına giriş yap.'; return }
  try {
    const data = { userId, fullName: fullName.value.trim(), phone: phone.value.trim(), city: city.value.trim(), district: district.value.trim(), line: line.value.trim(), postalCode: postalCode.value.trim() }
    if (!firebase) {
      const id = editingId.value || `demo-address-${crypto.randomUUID()}`
      const next = editingId.value
        ? addresses.value.map((address) => address.id === id ? { id, ...data } : address)
        : [...addresses.value, { id, ...data }]
      addresses.value = next
      writeAccountData(userId, 'addresses', next)
    } else if (editingId.value) {
      const current = addresses.value.find((address) => address.id === editingId.value)
      if (!current || current.userId !== userId) throw new Error('Address does not belong to current user')
      const { doc, updateDoc } = await import('firebase/firestore/lite')
      await updateDoc(doc(firebase.db, 'addresses', editingId.value), data)
      addresses.value = addresses.value.map((address) => address.id === editingId.value ? { id: editingId.value, ...data } : address)
    } else {
      const { addDoc, collection } = await import('firebase/firestore/lite')
      const created = await addDoc(collection(firebase.db, 'addresses'), data)
      addresses.value = [...addresses.value, { id: created.id, ...data }]
    }
    open.value = false
    resetForm()
  } catch {
    error.value = 'Adres kaydedilemedi. Firestore bağlantısını kontrol edin.'
  }
}

async function remove(id: string): Promise<void> {
  const userId = auth.user.value?.id
  const address = addresses.value.find((item) => item.id === id)
  if (!userId || !address || address.userId !== userId) return
  try {
    if (firebase) {
      const { deleteDoc, doc } = await import('firebase/firestore/lite')
      await deleteDoc(doc(firebase.db, 'addresses', id))
    }
    addresses.value = addresses.value.filter((item) => item.id !== id)
    if (!firebase) writeAccountData(userId, 'addresses', addresses.value)
  } catch { error.value = 'Adres silinemedi.' }
}
</script>

<template>
  <div>
    <UiNotice v-if="!firebase">Demo adresleri bu cihazda ve yalnızca bu demo hesabında saklanır. Firebase'e gönderilmez.</UiNotice>
    <UiNotice v-if="error" tone="error">{{ error }}</UiNotice>
    <div class="address-toolbar"><span>{{ addresses.length }} kayıtlı adres</span><UiButton @click="createAddress">+ Adres ekle</UiButton></div>
    <div v-if="addresses.length" class="address-grid">
      <article v-for="address in addresses" :key="address.id" class="address-card">
        <strong>{{ address.fullName }}</strong><span>{{ address.line }}</span><span>{{ address.district }}, {{ address.city }} {{ address.postalCode }}</span><small>{{ address.phone }}</small>
        <div class="address-actions"><button type="button" @click="editAddress(address)">Düzenle</button><button type="button" @click="remove(address.id)">Adresi sil</button></div>
      </article>
    </div>
    <UiEmptyState v-else title="Kayıtlı adres yok" description="Bu hesaba henüz adres eklenmedi." />
    <Teleport to="body">
      <div v-if="open" class="modal-backdrop" @click.self="open = false">
        <form class="address-modal" role="dialog" aria-modal="true" @submit.prevent="save">
          <header><h2>{{ editingId ? 'Adresi düzenle' : 'Yeni adres' }}</h2><button type="button" aria-label="Kapat" @click="open = false">×</button></header>
          <FormField v-model="fullName" label="Ad soyad" required /><FormField v-model="phone" label="Telefon" type="tel" required />
          <FormField v-model="city" label="Şehir" required /><FormField v-model="district" label="İlçe" required />
          <FormField v-model="line" label="Açık adres" required /><FormField v-model="postalCode" label="Posta kodu" required digits-only inputmode="numeric" pattern="[0-9]{5}" :maxlength="5" />
          <UiNotice v-if="error" tone="error">{{ error }}</UiNotice><UiButton type="submit">{{ editingId ? 'Değişiklikleri kaydet' : 'Adresi kaydet' }}</UiButton>
        </form>
      </div>
    </Teleport>
  </div>
</template>
