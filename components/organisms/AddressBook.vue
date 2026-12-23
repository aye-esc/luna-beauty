<script setup lang="ts">
import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where } from 'firebase/firestore'
import type { Address } from '~/types/catalog'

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

onMounted(async () => {
  await auth.waitForReady()
  if (!firebase || !auth.user.value) return
  try {
    const result = await getDocs(query(collection(firebase.db, 'addresses'), where('userId', '==', auth.user.value.id)))
    addresses.value = result.docs.map((item) => ({ id: item.id, ...item.data() }) as Address)
  } catch {
    error.value = 'Adresler alınamadı. Firestore kurallarını ve bağlantıyı kontrol edin.'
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
    ?? (!/^[0-9+()\s-]{10,}$/.test(phone.value) ? 'Geçerli bir telefon numarası girin.' : undefined)
    ?? ''
  if (error.value) return
  if (!firebase || !auth.user.value) { error.value = 'Adres kaydı için Firebase ayarı ve gerçek oturum gerekir; bu demo oturumunda adres saklanmadı.'; return }
  try {
    const data = { userId: auth.user.value.id, fullName: fullName.value.trim(), phone: phone.value.trim(), city: city.value.trim(), district: district.value.trim(), line: line.value.trim(), postalCode: postalCode.value.trim() }
    if (editingId.value) {
      await updateDoc(doc(firebase.db, 'addresses', editingId.value), data)
      addresses.value = addresses.value.map((address) => address.id === editingId.value ? { id: editingId.value, ...data } : address)
    } else {
      const created = await addDoc(collection(firebase.db, 'addresses'), data)
      addresses.value.push({ id: created.id, ...data })
    }
    open.value = false
    resetForm()
  } catch {
    error.value = 'Adres kaydedilemedi. Firestore bağlantısını kontrol edin.'
  }
}

async function remove(id: string): Promise<void> {
  if (!firebase) return
  try { await deleteDoc(doc(firebase.db, 'addresses', id)); addresses.value = addresses.value.filter((item) => item.id !== id) }
  catch { error.value = 'Adres silinemedi.' }
}
</script>

<template>
  <div>
    <UiNotice v-if="!firebase">Firebase yapılandırılmadı. Adres formu doğrulanabilir, ancak demo oturumunda adres kaydedilmez.</UiNotice>
    <UiNotice v-if="error" tone="error">{{ error }}</UiNotice>
    <div class="address-toolbar"><span>{{ addresses.length }} kayıtlı adres</span><UiButton @click="createAddress">+ Adres ekle</UiButton></div>
    <div v-if="addresses.length" class="address-grid">
      <article v-for="address in addresses" :key="address.id" class="address-card">
        <strong>{{ address.fullName }}</strong><span>{{ address.line }}</span><span>{{ address.district }}, {{ address.city }} {{ address.postalCode }}</span><small>{{ address.phone }}</small>
        <div class="address-actions"><button type="button" @click="editAddress(address)">Düzenle</button><button type="button" @click="remove(address.id)">Adresi sil</button></div>
      </article>
    </div>
    <UiEmptyState v-else title="Kayıtlı adres yok" description="Firebase yapılandırıldığında kendi adreslerini buraya ekleyebilirsin." />
    <Teleport to="body">
      <div v-if="open" class="modal-backdrop" @click.self="open = false">
        <form class="address-modal" role="dialog" aria-modal="true" @submit.prevent="save">
          <header><h2>{{ editingId ? 'Adresi düzenle' : 'Yeni adres' }}</h2><button type="button" aria-label="Kapat" @click="open = false">×</button></header>
          <FormField v-model="fullName" label="Ad soyad" required /><FormField v-model="phone" label="Telefon" type="tel" required />
          <FormField v-model="city" label="Şehir" required /><FormField v-model="district" label="İlçe" required />
          <FormField v-model="line" label="Açık adres" required /><FormField v-model="postalCode" label="Posta kodu" />
          <UiNotice v-if="error" tone="error">{{ error }}</UiNotice><UiButton type="submit">{{ editingId ? 'Değişiklikleri kaydet' : 'Adresi kaydet' }}</UiButton>
        </form>
      </div>
    </Teleport>
  </div>
</template>
