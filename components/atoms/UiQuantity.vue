<script setup lang="ts">
const props = withDefaults(defineProps<{ modelValue: number; max?: number }>(), { max: 99 })
const emit = defineEmits<{ 'update:modelValue': [value: number] }>()
</script>

<template>
  <div class="quantity">
    <button type="button" aria-label="Azalt" :disabled="modelValue <= 1" @click="emit('update:modelValue', Math.max(1, modelValue - 1))">−</button>
    <span>{{ modelValue }}</span>
    <button type="button" aria-label="Artır" :disabled="modelValue >= max" @click="emit('update:modelValue', Math.min(max, modelValue + 1))">+</button>
  </div>
</template>
