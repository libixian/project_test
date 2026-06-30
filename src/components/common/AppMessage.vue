<template>
  <transition name="message-fade">
    <div v-if="visible" class="app-message" :class="type">
      <span class="icon">{{ iconMap[type] }}</span>
      <span class="text">{{ message }}</span>
    </div>
  </transition>
</template>

<script setup>
defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  message: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'info'
  }
})

const iconMap = {
  success: '✓',
  warning: '!',
  error: '✕',
  info: 'i'
}
</script>

<style scoped>
.app-message {
  position: fixed;
  top: 20px;
  right: 24px;
  z-index: 99999;
  min-width: 220px;
  max-width: 360px;
  padding: 12px 16px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(18, 38, 63, 0.14);
  display: flex;
  align-items: center;
  gap: 10px;
  background: #ffffff;
  color: #22324c;
  border-left: 4px solid #216bff;
}

.app-message.success {
  border-left-color: #2f8f4e;
}

.app-message.warning {
  border-left-color: #ff9f2f;
}

.app-message.error {
  border-left-color: #d43838;
}

.app-message.info {
  border-left-color: #216bff;
}

.icon {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #eef3fb;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
}

.text {
  font-size: 14px;
  line-height: 1.5;
}

.message-fade-enter-active,
.message-fade-leave-active {
  transition: all 0.25s ease;
}

.message-fade-enter-from,
.message-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>