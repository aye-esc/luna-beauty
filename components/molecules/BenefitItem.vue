<script setup lang="ts">defineProps<{ icon: string; title: string; detail: string }>()</script>
<template><div class="benefit-item"><span>{{ icon }}</span><div><strong>{{ title }}</strong><small>{{ detail }}</small></div></div></template>
