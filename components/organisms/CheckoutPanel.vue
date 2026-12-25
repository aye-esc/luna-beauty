<script setup lang="ts">
import type { Address, Order } from '~/types/catalog'
import { readAccountData, writeAccountData } from '~/composables/useAccountStorage'

const cart = useCartStore()
const auth = useAuth()
const firebase = useNuxtApp().$firebase
const validation = useFormValidation()
const step = ref<'address' | 'shipping' | 'payment'>('address')
const name = ref('')
const email = ref('')
const phone = ref('')
const addressLine = ref('')
const city = ref('')
const district = ref('')
const postalCode = ref('')
const savedAddresses = ref<Address[]>([])
const selectedAddressId = ref('')
const saveAddress = ref(false)
const shipping = ref<'standard' | 'express'>('standard')
const accepted = ref(false)
const error = ref('')
const busy = ref(false)
let accountLoadVersion = 0

const total = computed(() => cart.subtotal + (shipping.value === 'express' ? 99 : 0))
const shippingCost = computed(() => shipping.value === 'express' ? 99 : 0)
const formattedTotal = computed(() => new Intl.NumberFormat('tr-TR', {
  style: 'currency', currency: 'TRY', maximumFractionDigits: 0
}).format(total.value))

function applyAddress(address?: Address): void {
  if (!address) return
  name.value = address.fullName
  phone.value = address.phone
  addressLine.value = address.line
  city.value = address.city
  district.value = address.district
  postalCode.value = address.postalCode
}

function selectAddress(): void {
  const address = savedAddresses.value.find((item) => item.id === selectedAddressId.value)
  if (address) { applyAddress(address); return }
  phone.value = ''; addressLine.value = ''; city.value = ''; district.value = ''; postalCode.value = ''
}

async function loadAccountData(): Promise<void> {
  const version = ++accountLoadVersion
  const user = auth.user.value
  savedAddresses.value = []
  selectedAddressId.value = ''
  name.value = ''; email.value = ''; phone.value = ''; addressLine.value = ''; city.value = ''; district.value = ''; postalCode.value = ''
  if (!user) return
  name.value = user.displayName ?? ''
  email.value = user.email
  if (!firebase) {
    savedAddresses.value = readAccountData(user.id, 'addresses', [])
    return
  }
  try {
    const { collection, getDocs, query, where } = await import('firebase/firestore/lite')
    const result = await getDocs(query(collection(firebase.db, 'addresses'), where('userId', '==', user.id)))
    if (version !== accountLoadVersion || auth.user.value?.id !== user.id) return
    savedAddresses.value = result.docs.map((item) => ({ id: item.id, ...item.data() }) as Address)
    const firstAddress = savedAddresses.value[0]
    if (firstAddress) {
      selectedAddressId.value = firstAddress.id
      applyAddress(firstAddress)
    }
  } catch {
    if (version === accountLoadVersion) error.value = 'Kayıtlı adresler alınamadı. Yeni adresi aşağıya girebilirsin.'
  }
}

onMounted(async () => { await auth.waitForReady(); await loadAccountData() })
watch(() => auth.user.value?.id ?? '', () => {
  if (import.meta.client && auth.ready.value) void loadAccountData()
})

function next(): void {
  error.value = ''
  if (step.value === 'address') {
    error.value = validation.validateRequired(name.value, 'Ad soyad')
      ?? validation.validateEmail(email.value)
      ?? validation.validateAddress(addressLine.value)
      ?? validation.validateRequired(city.value, 'Şehir')
      ?? validation.validateRequired(district.value, 'İlçe')
      ?? validation.validatePostalCode(postalCode.value)
      ?? (!/^[0-9+()\s-]{10,}$/.test(phone.value) ? 'Geçerli bir telefon numarası girin.' : undefined)
      ?? ''
    if (!error.value) step.value = 'shipping'
    return
  }
  if (step.value === 'shipping') { step.value = 'payment'; return }
  void submit()
}

async function submit(): Promise<void> {
  const postalCodeError = validation.validatePostalCode(postalCode.value)
  if (postalCodeError) { step.value = 'address'; error.value = postalCodeError; return }
  if (!accepted.value) { error.value = 'Demo sipariş koşullarını onaylayın.'; return }
  if (!cart.lines.length) { error.value = 'Sepetinde ürün bulunmuyor.'; return }
  busy.value = true
  error.value = ''
  const user = auth.user.value
  const address: Address = {
    id: selectedAddressId.value || 'checkout-address',
    userId: user?.id ?? 'guest',
    fullName: name.value.trim(), phone: phone.value.trim(), city: city.value.trim(),
    district: district.value.trim(), line: addressLine.value.trim(), postalCode: postalCode.value.trim()
  }
  try {
    let orderId = `demo-${Date.now()}`
    if (firebase && user) {
      const { addDoc, collection, serverTimestamp } = await import('firebase/firestore/lite')
      if (saveAddress.value && !selectedAddressId.value) {
        const saved = await addDoc(collection(firebase.db, 'addresses'), { ...address, createdAt: serverTimestamp() })
        address.id = saved.id
      }
      const created = await addDoc(collection(firebase.db, 'orders'), {
        userId: user.id, items: cart.lines, subtotal: cart.subtotal, shippingCost: shippingCost.value,
        purchasedProductIds: cart.lines.map((line) => line.product.id),
        total: total.value, address, shippingMethod: shipping.value,
        paymentMethod: 'simulated', status: 'created', createdAt: serverTimestamp()
      })
      orderId = created.id
    } else if (user) {
      if (saveAddress.value && !selectedAddressId.value) {
        const savedAddress: Address = { ...address, id: `demo-address-${crypto.randomUUID()}` }
        savedAddresses.value = [...savedAddresses.value, savedAddress]
        writeAccountData(user.id, 'addresses', savedAddresses.value)
        address.id = savedAddress.id
      }
      const orders = readAccountData<Order[]>(user.id, 'orders', [])
      const createdAt = new Date().toISOString()
      const order: Order = {
        id: `demo-${Date.now()}`, userId: user.id, items: [...cart.lines], subtotal: cart.subtotal,
        purchasedProductIds: cart.lines.map((line) => line.product.id),
        shippingCost: shippingCost.value, total: total.value, shippingMethod: shipping.value,
        address, status: 'created', createdAt
      }
      writeAccountData(user.id, 'orders', [...orders, order])
      orderId = order.id
    }
    const confirmationKey = user ? `luna:order-confirmation:${encodeURIComponent(user.id)}` : 'luna:order-confirmation:guest'
    sessionStorage.setItem(confirmationKey, JSON.stringify({
        id: orderId, name: address.fullName, email: email.value, total: total.value,
      count: cart.itemCount, address, stored: Boolean(firebase && user)
    }))
    cart.clearCart()
    await navigateTo('/siparis-onayi')
  } catch {
    error.value = 'Sipariş kaydedilemedi. Firebase bağlantısını kontrol edin.'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div v-if="cart.lines.length" class="checkout-layout">
    <form class="form-card checkout-form" @submit.prevent="next">
      <div class="checkout-steps"><span :class="{ 'is-active': step === 'address' }">1. Adres</span><span :class="{ 'is-active': step === 'shipping' }">2. Kargo</span><span :class="{ 'is-active': step === 'payment' }">3. Ödeme</span></div>
      <template v-if="step === 'address'">
        <UiSectionTitle title="Teslimat bilgileri" subtitle="Giriş yaptıysan profil ve kayıtlı adres bilgilerin kullanılabilir." />
        <label v-if="savedAddresses.length" class="field"><span>Kayıtlı adres</span><select v-model="selectedAddressId" @change="selectAddress"><option value="">Yeni adres gir</option><option v-for="address in savedAddresses" :key="address.id" :value="address.id">{{ address.fullName }} · {{ address.city }}, {{ address.district }}</option></select></label>
        <FormField v-model="name" label="Ad soyad" required />
        <FormField v-model="email" label="E-posta" type="email" required />
        <FormField v-model="phone" label="Telefon" type="tel" required />
        <FormField v-model="addressLine" label="Açık adres" required />
        <div class="checkout-address-row"><FormField v-model="city" label="Şehir" required /><FormField v-model="district" label="İlçe" required /></div>
          <FormField v-model="postalCode" label="Posta kodu" required digits-only inputmode="numeric" pattern="[0-9]{5}" :maxlength="5" />
        <UiCheckbox v-if="auth.user.value && !selectedAddressId" v-model="saveAddress" label="Bu adresi hesabıma kaydet" />
      </template>
      <template v-else-if="step === 'shipping'">
        <UiSectionTitle title="Kargo yöntemi" subtitle="Kargo seçimi bu eğitim demosunda simüle edilir." />
        <UiCheckbox :model-value="shipping === 'standard'" label="Standart teslimat · ücretsiz demo" @update:model-value="shipping = $event ? 'standard' : 'express'" />
        <UiCheckbox :model-value="shipping === 'express'" label="Hızlı teslimat · 99 ₺ demo" @update:model-value="shipping = $event ? 'express' : 'standard'" />
      </template>
      <template v-else>
        <UiSectionTitle title="Demo ödeme" subtitle="Gerçek kart bilgisi istemiyoruz ve ödeme almıyoruz." />
        <UiNotice>Bu adım ödeme sağlayıcısına bağlanmaz; yalnızca demo sipariş özeti oluşturur.</UiNotice>
        <UiCheckbox v-model="accepted" label="Ödeme alınmayacağını ve siparişin eğitim demosu olduğunu anladım." />
      </template>
      <UiNotice v-if="error" tone="error">{{ error }}</UiNotice>
      <div class="checkout-actions"><UiButton v-if="step !== 'address'" variant="outline" @click="step = step === 'payment' ? 'shipping' : 'address'">Geri</UiButton><UiButton type="submit" :disabled="busy">{{ busy ? 'Kaydediliyor…' : step === 'payment' ? 'Demo siparişi oluştur' : 'Devam et' }}</UiButton></div>
    </form>
    <aside class="summary-card">
      <UiSectionTitle title="Sipariş özeti" />
      <CartItem v-for="line in cart.lines" :key="line.product.id" :line="line" readonly />
      <OrderRow label="Ürünler" :value="new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(cart.subtotal)" />
      <OrderRow label="Kargo" :value="shipping === 'express' ? '99 ₺' : 'Ücretsiz demo'" />
      <OrderRow label="Toplam" :value="formattedTotal" />
      <UiNotice>Gerçek ödeme alınmaz.</UiNotice>
    </aside>
  </div>
  <UiEmptyState v-else title="Ödeme adımına geçmek için ürün ekle" description="Sepetinde ürün bulunmuyor."><NuxtLink class="button button--solid" to="/makyaj">Ürünleri keşfet</NuxtLink></UiEmptyState>
</template>
