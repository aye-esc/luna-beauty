<script setup lang="ts">defineProps<{ label: string; forId: string; hint?: string }>()</script>
<template><div class="field"><label :for="forId">{{ label }}</label><slot /><small v-if="hint">{{ hint }}</small></div></template>
