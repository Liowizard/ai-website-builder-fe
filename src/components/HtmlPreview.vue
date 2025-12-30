<template>
  <div class="preview">
    <div class="header">
      <h2>🌐 Live Preview</h2>

    <button
      v-if="html"
      class="open-link"
      title="Open preview in new tab"
      @click="openInNewTab"
    >
      Open in new tab ↗
    </button>

    </div>

    <iframe
      v-if="html"
      :key="html"
      :srcdoc="html"
      sandbox="allow-scripts allow-same-origin"
    ></iframe>

    <div v-else class="placeholder">
      Preview will appear here
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  html: {
    type: String,
    default: ""
  }
})

function openInNewTab() {
  const newWindow = window.open("", "_blank")

  if (!newWindow) {
    alert("Popup blocked. Please allow popups.")
    return
  }

  newWindow.document.open()
  newWindow.document.write(props.html)
  newWindow.document.close()
}
</script>

<style scoped>
.preview {
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  overflow: hidden;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

h2 {
  margin: 0;
}

iframe {
  flex: 1;
  width: 100%;
  border: 1px solid #ccc;
}

.placeholder {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #888;
}

.open-link {
  background: transparent;
  border: 1px solid #e5e7eb;
  color: #374151;
  font-size: 13px;
  padding: 4px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.open-link:hover {
  background: #f9fafb;
  border-color: #d1d5db;
}

.open-link:active {
  transform: translateY(1px);
}

</style>
