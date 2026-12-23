<script setup lang="ts">
const benefits = [
  { icon: '↗', title: 'Kolay keşif', detail: 'Markalar ve kategoriler bir arada' },
  { icon: '♡', title: 'Favorilerini sakla', detail: 'Sevdiğin ürünlere sonra dön' },
  { icon: '✓', title: 'Demo sipariş akışı', detail: 'Gerçek ödeme alınmadan adımları dene' }
]
</script>
<template><section class="benefits-row" aria-label="Mağaza özellikleri"><BenefitItem v-for="benefit in benefits" :key="benefit.title" v-bind="benefit" /></section></template>
