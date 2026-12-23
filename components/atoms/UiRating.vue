<script setup lang="ts">defineProps<{ rating: number; count?: number }>()</script>
<template><span class="rating" :aria-label="`${rating} / 5 puan`">★ {{ rating.toFixed(1) }} <small v-if="count">({{ count }})</small></span></template>
