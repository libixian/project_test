<template>
  <div class="menu-wrap">
    <div class="logo-box" :class="{ collapsed: appStore.sidebarCollapsed }">
      <div class="logo">⚡</div>
      <div v-if="!appStore.sidebarCollapsed" class="logo-text">
        <h2>智慧购电平台</h2>
        <p>预测与优化系统</p>
      </div>
    </div>

    <nav class="menu">
      <RouterLink
        v-for="item in menus"
        :key="item.path"
        :to="item.path"
        class="item"
        :class="{ collapsed: appStore.sidebarCollapsed }"
      >
        <span class="icon">{{ item.icon }}</span>
        <span v-if="!appStore.sidebarCollapsed" class="label">
          {{ item.name }}
        </span>
      </RouterLink>
    </nav>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useAppStore } from '../../stores/app'

const appStore = useAppStore()

const menus = [
  { name: '系统首页', path: '/home', icon: '🏠' },
  { name: '数据管理', path: '/data', icon: '📁' },
  { name: '负荷预测', path: '/forecast', icon: '📈' },
  { name: '光伏出力', path: '/pv', icon: '☀️' },
  { name: '储能调度', path: '/storage', icon: '🔋' },
  { name: '购电优化', path: '/purchase', icon: '⚙️' },
  { name: '结果分析', path: '/result', icon: '📊' },
  { name: '系统设置', path: '/setting', icon: '🛠️' }
]
</script>

<style scoped>
.menu-wrap {
  height: 100%;
  padding: 20px 12px;
}

.logo-box {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 28px;
  padding: 0 6px;
}

.logo-box.collapsed {
  justify-content: center;
}

.logo {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: rgba(255,255,255,0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  flex-shrink: 0;
}

.logo-text h2 {
  margin: 0;
  font-size: 18px;
}

.logo-text p {
  margin: 4px 0 0;
  font-size: 12px;
  opacity: 0.8;
}

.menu {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  text-decoration: none;
  padding: 12px 14px;
  border-radius: 10px;
  transition: all 0.2s ease;
}

.item.collapsed {
  justify-content: center;
  padding: 12px 0;
}

.item:hover,
.router-link-active {
  background: rgba(255,255,255,0.14);
}

.icon {
  width: 20px;
  text-align: center;
  flex-shrink: 0;
}

.label {
  white-space: nowrap;
}
</style>