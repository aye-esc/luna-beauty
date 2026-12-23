<script setup lang="ts">
withDefaults(defineProps<{ modelValue: string; id?: string; placeholder?: string; type?: string; label?: string; required?: boolean }>(), { id: undefined, placeholder: '', type: 'text', label: '', required: false })
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
</script>
<template><label class="input-wrap"><span v-if="label">{{ label }}</span><input :id="id" :type="type" :value="modelValue" :placeholder="placeholder" :required="required" @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"></label></template>
