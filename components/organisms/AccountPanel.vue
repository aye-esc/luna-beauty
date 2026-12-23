<script setup lang="ts">defineProps<{ title: string; description: string }>()</script>
<template><div class="account-layout"><AccountNav/><section class="account-content"><UiSectionTitle :title="title" :subtitle="description"/><slot/></section></div></template>
