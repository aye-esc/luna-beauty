<script setup lang="ts">defineProps<{ tone?: 'dark' | 'soft' | 'sale' }>()</script>
<template><span class="badge" :class="`badge--${tone ?? 'soft'}`"><slot /></span></template>
