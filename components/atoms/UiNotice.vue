<script setup lang="ts">defineProps<{ tone?: 'info' | 'error' | 'success' }>()</script>
<template><div class="notice" :class="`notice--${tone ?? 'info'}`" role="status"><slot /></div></template>
