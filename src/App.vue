<template>
  <router-view />
  <AppMessage
    :visible="messageStore.visible"
    :message="messageStore.message"
    :type="messageStore.type"
  />
</template>

<script setup>
import AppMessage from './components/common/AppMessage.vue'
import { useMessageStore } from './stores/message'

const messageStore = useMessageStore()
</script>