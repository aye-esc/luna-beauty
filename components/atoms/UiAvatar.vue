<script setup lang="ts">defineProps<{ name: string }>(); const initials = (name: string) => name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toLocaleUpperCase('tr-TR')).join('')</script>
<template><span class="avatar" aria-hidden="true">{{ initials(name) }}</span></template>
