<template>
  <div class="chat">
    <h2>💬 Chat</h2>

    <div class="messages">
      <MessageItem
        v-for="(msg, i) in messages"
        :key="i"
        :role="msg.role"
        :content="msg.content"
      />
    </div>

    <div class="input">
      <input
        :value="userPrompt"
        @input="$emit('update:userPrompt', $event.target.value)"
        @keyup.enter="$emit('send')"
        placeholder="Describe or ask for changes..."
      />
      <button @click="$emit('send')">Send</button>
    </div>
  </div>
</template>

<script setup>
import MessageItem from "./MessageItem.vue"

defineProps({
  messages: Array,
  userPrompt: String
})

defineEmits(["send", "update:userPrompt"])
</script>

<style scoped>
.chat {
  width: 40%;
  display: flex;
  flex-direction: column;
  border-right: 1px solid #ddd;
  padding: 10px;
}
.messages {
  flex: 1;
  overflow-y: auto;
}
.input {
  display: flex;
  gap: 5px;
}
input {
  flex: 1;
  padding: 8px;
}
button {
  padding: 8px 14px;
  cursor: pointer;
}
</style>
