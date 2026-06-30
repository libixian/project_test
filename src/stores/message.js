import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMessageStore = defineStore('message', () => {
  const visible = ref(false)
  const message = ref('')
  const type = ref('info')
  let timer = null

  const showMessage = (msg, msgType = 'info', duration = 2200) => {
    message.value = msg
    type.value = msgType
    visible.value = true

    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      visible.value = false
    }, duration)
  }

  const hideMessage = () => {
    visible.value = false
    if (timer) clearTimeout(timer)
  }

  return {
    visible,
    message,
    type,
    showMessage,
    hideMessage
  }
})