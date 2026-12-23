<script setup lang="ts">
const toast = useToast()
const messages = toast.messages
</script>

<template>
  <Teleport to="body">
    <div class="toast-stack" aria-live="polite">
      <div v-for="message in messages" :key="message.id" class="toast-message" :class="`toast-message--${message.tone}`">
        <span>{{ message.text }}</span>
        <button type="button" aria-label="Bildirimi kapat" @click="toast.dismiss(message.id)">×</button>
      </div>
    </div>
  </Teleport>
</template>
