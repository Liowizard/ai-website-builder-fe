<template>
  <div class="preview">
    <h2>🌐 Live Preview</h2>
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
defineProps({
  html: {
    type: String,
    default: ""
  }
})
</script>

<style scoped>
.preview {
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  overflow: hidden;
}

h2 {
  margin: 0 0 10px 0;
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
</style>
