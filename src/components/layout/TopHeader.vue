<template>
  <div class="header-box">
    <div class="left-area">
      <button class="menu-btn" @click="appStore.toggleSidebar">
        {{ appStore.sidebarCollapsed ? '☰' : '✕' }}
      </button>

      <div class="title-box">
        <BreadcrumbNav />
        <h1>{{ pageTitle }}</h1>
        <p>{{ pageSubtitle }}</p>
      </div>
    </div>

    <div class="right-area">
      <div class="time-box">
        <div class="date-text">{{ currentDate }}</div>
        <div class="time-text">{{ currentTime }}</div>
      </div>

      <div class="user-box" @click="handleLogout">
        <span class="user-avatar">管</span>
        <span class="user-name">管理员</span>
        <span class="logout-text">退出</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '../../stores/app'
import { useMessageStore } from '../../stores/message'
import BreadcrumbNav from './BreadcrumbNav.vue'

const appStore = useAppStore()
const messageStore = useMessageStore()
const route = useRoute()
const router = useRouter()

const pageTitle = computed(() => route.meta.title || '智慧购电平台')
const pageSubtitle = computed(() => route.meta.subtitle || '欢迎进入系统页面')

const currentDate = ref('')
const currentTime = ref('')
let timer = null

const updateDateTime = () => {
  const now = new Date()

  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')

  const weekMap = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const weekDay = weekMap[now.getDay()]

  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')

  currentDate.value = `${year}-${month}-${day} ${weekDay}`
  currentTime.value = `${hours}:${minutes}:${seconds}`
}

const handleLogout = () => {
  localStorage.removeItem('demo_token')
  localStorage.removeItem('demo_user')

  messageStore.showMessage('已退出登录', 'success')

  setTimeout(() => {
    router.push('/login')
  }, 500)
}

onMounted(() => {
  updateDateTime()
  timer = setInterval(updateDateTime, 1000)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.header-box {
  height: 100%;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.left-area {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.menu-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: #f3f6fb;
  border-radius: 10px;
  cursor: pointer;
  font-size: 18px;
  color: var(--color-text-main);
  flex-shrink: 0;
}

.menu-btn:hover {
  background: #e9eef8;
}

.title-box {
  min-width: 0;
}

.title-box h1 {
  margin: 0 0 4px;
  font-size: 22px;
  color: var(--color-text-main);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.title-box p {
  margin: 0;
  font-size: 13px;
  color: var(--color-text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.right-area {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

.time-box {
  text-align: right;
}

.date-text {
  font-size: 13px;
  color: var(--color-text-secondary);
  margin-bottom: 2px;
}

.time-text {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-main);
}

.user-box {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f4f7fb;
  border-radius: 12px;
  padding: 8px 14px;
  color: var(--color-text-main);
  cursor: pointer;
  transition: 0.2s ease;
}

.user-box:hover {
  background: #eaf0f8;
}

.user-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
}

.user-name {
  font-size: 14px;
}

.logout-text {
  font-size: 13px;
  color: var(--color-text-secondary);
}

@media (max-width: 992px) {
  .date-text,
  .time-text {
    display: none;
  }
}

@media (max-width: 768px) {
  .title-box h1 {
    font-size: 16px;
  }

  .title-box p {
    display: none;
  }

  .user-name,
  .logout-text {
    display: none;
  }

  .user-box {
    padding: 6px 8px;
  }
}
</style>