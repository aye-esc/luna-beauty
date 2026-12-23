<script setup lang="ts">
import type { ApiList, Product } from '~/types/catalog'

usePageSeo('Özel setler', 'Kozmetik ve parfüm seçkisindeki özel ürün setlerini keşfet.')
const config = useRuntimeConfig()
const { data, pending, error } = await useFetch<ApiList<Product>>('/search', {
  baseURL: String(config.public.apiBase),
  query: { q: 'set', limit: 100, sort: 'featured' }
})
</script>

<template>
  <Breadcrumbs :items="[{ label: 'Ana sayfa', to: '/' }, { label: 'Özel setler' }]" />
  <PageIntro eyebrow="HEDİYE VE SEÇKİ" title="Özel setler" description="Makyaj ve parfüm kategorilerindeki set ürünlerini keşfet." />
  <ProductGrid :products="data?.data ?? []" :loading="pending" :error="Boolean(error)" empty-title="Özel set bulunamadı" />
</template>
