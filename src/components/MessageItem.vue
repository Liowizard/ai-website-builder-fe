<template>
  <div :class="['message', role]">
    <strong v-if="role === 'assistant'">🤖 </strong>
    <strong v-else>🧑 </strong>
    <span>{{ content }}</span>
  </div>
</template>

<script setup>
defineProps({
  role: String,
  content: String
})
</script>

<style scoped>
.message {
  margin-bottom: 8px;
  word-break: break-word;
}
.message.user {
  text-align: right;
}
.message.assistant {
  text-align: left;
}
</style>
