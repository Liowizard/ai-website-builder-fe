<template>
  <div class="app">
    <!-- Left Chat Panel -->
    <ChatPanel
      :messages="messages"
      v-model:userPrompt="userPrompt"
      @send="handleSend"
      :loading="loading"
    />

    <!-- Right Preview Panel -->
    <div class="preview-container">
      <div v-if="warning" class="warning">
        ⚠️ {{ warning }}
      </div>

      <HtmlPreview :html="html" />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import ChatPanel from "./components/ChatPanel.vue"
import HtmlPreview from "./components/HtmlPreview.vue"
import { generateHtml } from "./services/api.js"

const messages = ref([])
const userPrompt = ref("")
const html = ref("")
const warning = ref("")
const loading = ref(false)

async function handleSend() {
  if (!userPrompt.value.trim()) return

  messages.value.push({ role: "user", content: userPrompt.value })
  loading.value = true

  try {
    const res = await generateHtml(userPrompt.value, html.value)

    html.value = res.html
    warning.value = res.warning || ""

    messages.value.push({
      role: "assistant",
      content: res.assistant_message || "HTML updated ✅"
    })
  } catch (err) {
    messages.value.push({
      role: "assistant",
      content: "❌ Error generating HTML"
    })
  } finally {
    loading.value = false
    userPrompt.value = "" // clear input after sending
  }
}
</script>

<style>
.app {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

/* Right preview panel */
.preview-container {
  width: 60%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 10px;
  overflow: hidden;
}

.warning {
  background: #fff3cd;
  color: #856404;
  border: 1px solid #ffeeba;
  padding: 8px 12px;
  border-radius: 4px;
  margin-bottom: 8px;
  font-weight: 500;
}
</style>
