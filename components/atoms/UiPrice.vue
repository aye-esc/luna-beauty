<script setup lang="ts">defineProps<{ amount: number }>(); const format = (amount: number) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(amount)</script>
<template><strong class="price">{{ format(amount) }}</strong></template>
