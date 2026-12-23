<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'solid' | 'outline' | 'text'; type?: 'button' | 'submit'; disabled?: boolean }>(), { variant: 'solid', type: 'button', disabled: false })
</script>
<template><button class="button" :class="`button--${variant}`" :type="type" :disabled="disabled"><slot /></button></template>
