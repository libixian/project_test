<template>
  <div class="breadcrumb">
    <RouterLink to="/home" class="root">系统首页</RouterLink>
    <span class="separator">/</span>
    <span class="current">{{ currentCrumb }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'

const route = useRoute()

const currentCrumb = computed(() => {
  return route.meta.breadcrumb || route.meta.title || '当前页面'
})
</script>

<style scoped>
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--color-text-secondary);
  margin-bottom: 6px;
}

.root {
  color: var(--color-text-secondary);
}

.separator {
  color: #b0bac8;
}

.current {
  color: var(--color-primary);
  font-weight: 600;
}
</style>