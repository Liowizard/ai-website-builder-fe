<template>
  <div class="app">
    <!-- Left Chat Panel -->
    <ChatPanel
      :messages="messages"
      v-model:userPrompt="userPrompt"
      @send="handleSend"
      :disabled="loading"
    />

    <!-- Right Preview Panel -->
    <div class="preview-container">
      <!-- Warning -->
      <div v-if="warning" class="warning">
        ⚠️ {{ warning }}
      </div>

      <!-- Loader -->
      <div v-if="loading" class="loader">
        Generating HTML...
      </div>

      <!-- HtmlPreview (hide while loading) -->
      <HtmlPreview v-else :html="html" />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import ChatPanel from "./components/ChatPanel.vue"
import HtmlPreview from "./components/HtmlPreview.vue"
import { generateHtml } from "./services/api"

const messages = ref([])
const userPrompt = ref("")
const html = ref("")
const warning = ref("")
const loading = ref(false)   // 🔥 new

async function handleSend() {
  if (!userPrompt.value.trim()) return

  messages.value.push({ role: "user", content: userPrompt.value })
  loading.value = true       // 🔥 start loader

  try {
    const res = await generateHtml(userPrompt.value, html.value)

    html.value = res.html
    warning.value = res.warning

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
    loading.value = false    // 🔥 stop loader
  }

  userPrompt.value = ""
}
</script>

<style>
.app {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.chat-panel {
  width: 40%;
  display: flex;
  flex-direction: column;
  border-right: 1px solid #ddd;
  overflow: hidden;
}

.preview-container {
  width: 60%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative; /* for loader overlay if needed */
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

iframe {
  flex: 1;
  width: 100%;
  border: 1px solid #ccc;
}

.loader {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: 500;
  color: #333;
  background: #f5f5f5; /* light overlay */
}
</style>
