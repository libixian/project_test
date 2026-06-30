<template>
  <div class="stat-card">
    <div class="stat-title">{{ title }}</div>
    <div class="stat-value">{{ value }}</div>
    <div class="stat-sub">{{ sub }}</div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  value: String,
  sub: String
})
</script>

<style scoped>
.stat-card {
  background: var(--color-card);
  border-radius: var(--radius-lg);
  padding: var(--card-padding);
  box-shadow: var(--shadow-card);
}

.stat-title {
  font-size: 14px;
  color: var(--color-text-secondary);
  margin-bottom: 10px;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-text-main);
  margin-bottom: 8px;
}

.stat-sub {
  font-size: 13px;
  color: var(--color-text-light);
}
</style>