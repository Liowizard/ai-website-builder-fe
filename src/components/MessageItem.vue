<template>
  <div :class="['msg', role]">
    {{ content }}
  </div>
</template>

<script setup>
defineProps({
  role: String,
  content: String
})
</script>

<style scoped>
.msg {
  margin: 6px 0;
  padding: 8px;
  border-radius: 6px;
  max-width: 80%;
}
.user {
  background: #e3f2fd;
  align-self: flex-end;
}
.assistant {
  background: #f1f1f1;
}
</style>
