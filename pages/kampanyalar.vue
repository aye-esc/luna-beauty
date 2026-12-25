<script setup lang="ts">
import type { ApiList, Product } from '~/types/catalog'
const route = useRoute()
usePageSeo('Kampanyalar', 'Ürün fırsatları, hediye setleri ve marka seçkilerini Luna Beauty demo mağazasında keşfet.')
const config = useRuntimeConfig()
const { data, pending, error } = await useFetch<ApiList<Product>>('/campaigns', { baseURL: String(config.public.apiBase) })
</script>
<template>
  <NuxtPage v-if="route.path !== '/kampanyalar'" />
  <div v-else class="campaigns-page">
    <CampaignGrid :products="data?.data ?? []" :error="Boolean(error)" />
    <UiLoading v-if="pending" />
  </div>
</template>
