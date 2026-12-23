<script setup lang="ts">
const cart = useCartStore()
const formatPrice = (amount: number) => new Intl.NumberFormat('tr-TR', {
  style: 'currency', currency: 'TRY', maximumFractionDigits: 0
}).format(amount)
</script>

<template>
  <div v-if="cart.lines.length" class="cart-layout">
    <div class="cart-list"><CartItem v-for="line in cart.lines" :key="line.product.id" :line="line" /></div>
    <aside class="summary-card">
      <UiSectionTitle title="Sipariş özeti" />
      <OrderRow label="Ürünler" :value="formatPrice(cart.subtotal)" />
      <OrderRow label="Kargo" value="Demo · hesaplanmadı" />
      <UiDivider />
      <OrderRow label="Genel toplam (kargo hariç)" :value="formatPrice(cart.subtotal)" />
      <NuxtLink class="button button--solid button--block" to="/odeme">Demo ödeme adımına geç</NuxtLink>
      <p>Gerçek ödeme alınmaz.</p>
    </aside>
  </div>
  <UiEmptyState v-else title="Sepetin şimdilik boş" description="Yeni favorilerini keşfet ve sepetine ekle.">
    <NuxtLink class="button button--solid" to="/makyaj">Alışverişe başla</NuxtLink>
  </UiEmptyState>
</template>
