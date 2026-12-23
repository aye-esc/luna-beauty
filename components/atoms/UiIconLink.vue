<script setup lang="ts">defineProps<{ to: string; label: string; icon: string }>()</script>
<template><NuxtLink class="icon-link" :to="to"><span aria-hidden="true">{{ icon }}</span><span>{{ label }}</span></NuxtLink></template>
