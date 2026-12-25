<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: ['auth'] })
const route = useRoute()
</script>
<template>
  <NuxtPage v-if="route.path !== '/hesabim/siparislerim'" />
  <AccountPanel v-else title="Siparişlerim" description="Hesabına ait sipariş geçmişi.">
    <OrderHistory />
  </AccountPanel>
</template>
