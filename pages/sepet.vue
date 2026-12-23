<script setup lang="ts">
usePageSeo('Sepet', 'Sepetindeki demo ürünleri görüntüle.')
</script>

<template>
  <Breadcrumbs :items="[{ label: 'Ana sayfa', to: '/' }, { label: 'Sepet' }]" />
  <PageIntro eyebrow="ALIŞVERİŞ SEPETİ" title="Sepetin" description="Seçtiğin ürünleri gözden geçir." />
  <CartPanel />
</template>
