<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue: string
  id?: string
  placeholder?: string
  type?: string
  label?: string
  required?: boolean
  pattern?: string
  maxLength?: number
  inputmode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search'
  digitsOnly?: boolean
}>(), { id: undefined, placeholder: '', type: 'text', label: '', required: false, pattern: undefined, maxLength: undefined, inputmode: undefined, digitsOnly: false })
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
function update(event: Event): void {
  const input = event.target as HTMLInputElement
  const value = props.digitsOnly ? input.value.replace(/\D/g, '').slice(0, props.maxLength ?? 5) : input.value
  if (input.value !== value) input.value = value
  emit('update:modelValue', value)
}
</script>
<template><label class="input-wrap"><span v-if="label">{{ label }}</span><input :id="id" :type="type" :value="modelValue" :placeholder="placeholder" :required="required" :pattern="pattern" :maxlength="maxLength" :inputmode="inputmode" @input="update"></label></template>
