<template>
  <div class="chat">
    <h2>💬 Chat</h2>

    <div class="messages" ref="messagesContainer">
      <MessageItem
        v-for="(msg, i) in messages"
        :key="i"
        :role="msg.role"
        :content="msg.content"
      />
    </div>

    <div class="input">
      <input
        ref="inputField"
        :value="userPrompt"
        :disabled="loading"
        @input="$emit('update:userPrompt', $event.target.value)"
        @keyup.enter="sendPrompt"
        placeholder="Describe or ask for changes..."
      />
      <button @click="sendPrompt" :disabled="loading">
        {{ loading ? "Sending..." : "Send" }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, watch } from "vue"
import MessageItem from "./MessageItem.vue"

const props = defineProps({
  messages: Array,
  userPrompt: String,
  loading: Boolean
})
const emit = defineEmits(["send", "update:userPrompt"])

const inputField = ref(null)
const messagesContainer = ref(null)

function sendPrompt() {
  if (!props.userPrompt.trim()) return
  emit("send")

  nextTick(() => {
    inputField.value?.focus()
    messagesContainer.value.scrollTop =
      messagesContainer.value.scrollHeight
  })  
}

// Auto-scroll when new message arrives
watch(
  () => props.messages.length,
  () => {
    nextTick(() => {
      messagesContainer.value.scrollTop =
        messagesContainer.value.scrollHeight
    })
  }
)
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
  margin-bottom: 10px;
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
