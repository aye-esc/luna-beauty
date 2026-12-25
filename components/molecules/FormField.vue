<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  type?: string
  placeholder?: string
  modelValue: string
  required?: boolean
  digitsOnly?: boolean
  inputmode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search'
  pattern?: string
  maxlength?: number
}>(), { digitsOnly: false, inputmode: undefined, pattern: undefined, maxlength: undefined })
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
</script>
<template>
  <UiField :label="label" :for-id="label.toLowerCase().replaceAll(' ', '-')">
    <UiInput :id="label.toLowerCase().replaceAll(' ', '-')" :model-value="modelValue" :type="type" :placeholder="placeholder" :required="required" :digits-only="digitsOnly" :inputmode="inputmode" :pattern="pattern" :max-length="maxlength" @update:model-value="emit('update:modelValue', $event)" />
  </UiField>
</template>
