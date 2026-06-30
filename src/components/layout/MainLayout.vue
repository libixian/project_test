<template>
  <div class="layout">
    <aside class="sidebar" :class="{ collapsed: appStore.sidebarCollapsed }">
      <SideMenu />
    </aside>

    <div class="main-area">
      <header class="header">
        <TopHeader />
      </header>

      <main class="content">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import SideMenu from './SideMenu.vue'
import TopHeader from './TopHeader.vue'
import { useAppStore } from '../../stores/app'

const appStore = useAppStore()
</script>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
  background: #f5f7fa;
}

.sidebar {
  width: 240px;
  background: linear-gradient(180deg, #12345b, #1a4a80);
  color: #fff;
  transition: width 0.25s ease;
  overflow: hidden;
}

.sidebar.collapsed {
  width: 72px;
}

.main-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.header {
  height: 64px;
  background: #fff;
  border-bottom: 1px solid #e8edf3;
}

.content {
  flex: 1;
  padding: 20px;
}
</style>