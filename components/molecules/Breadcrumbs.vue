<script setup lang="ts">defineProps<{ items: Array<{ label: string; to?: string }> }>()</script>
<template><nav class="breadcrumbs" aria-label="Sayfa yolu"><template v-for="(item, index) in items" :key="item.label"><NuxtLink v-if="item.to" :to="item.to">{{ item.label }}</NuxtLink><span v-else>{{ item.label }}</span><i v-if="index < items.length - 1">/</i></template></nav></template>
