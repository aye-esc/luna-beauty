<script setup lang="ts">
usePageSeo('Demo ödeme', 'Ödeme alınmayan eğitim amaçlı sipariş akışı.')
</script>
<template>
  <Breadcrumbs :items="[{ label: 'Sepet', to: '/sepet' }, { label: 'Demo ödeme' }]" />
  <PageIntro title="Teslimat bilgileri" description="Ödeme alınmayan eğitim amaçlı sipariş akışı." />
  <CheckoutPanel />
</template>
