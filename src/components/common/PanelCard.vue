<template>
  <div class="panel-card">
    <div class="panel-header" v-if="title || $slots.headerRight">
      <h3 class="panel-title">{{ title }}</h3>
      <div class="panel-right">
        <slot name="headerRight"></slot>
      </div>
    </div>

    <div class="panel-body">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String
})
</script>

<style scoped>
.panel-card {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: var(--card-padding);
  box-shadow: var(--shadow-card);
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.panel-title {
  margin: 0;
  font-size: 18px;
  color: var(--color-text-main);
}

.panel-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.panel-body {
  width: 100%;
}
</style>