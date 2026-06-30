<template>
  <div class="login-page">
    <div class="login-bg"></div>

    <div class="login-container">
      <div class="login-left">
        <div class="brand-box">
          <div class="brand-icon">⚡</div>
          <div>
            <h1>智慧购电平台</h1>
            <p>光伏楼宇短期负荷预测及购电策略优化系统</p>
          </div>
        </div>

        <div class="intro-box">
          <h2>欢迎使用系统</h2>
          <ul>
            <li>负荷预测分析</li>
            <li>光伏出力评估</li>
            <li>储能调度协同</li>
            <li>分时购电优化</li>
            <li>综合结果分析</li>
          </ul>
        </div>
      </div>

      <div class="login-right">
        <div class="login-card">
          <h2>用户登录</h2>
          <p class="sub-text">请输入账号和密码进入系统</p>

          <div class="form-item">
            <label>用户名</label>
            <input
              v-model="form.username"
              type="text"
              placeholder="请输入用户名"
              @keyup.enter="handleLogin"
            />
          </div>

          <div class="form-item">
            <label>密码</label>
            <input
              v-model="form.password"
              type="password"
              placeholder="请输入密码"
              @keyup.enter="handleLogin"
            />
          </div>

          <div class="remember-row">
            <label class="remember-box">
              <input v-model="rememberMe" type="checkbox" />
              <span>记住我</span>
            </label>
            <span class="hint-text"></span>
          </div>

          <button class="login-btn" @click="handleLogin" :disabled="loading">
            {{ loading ? '登录中...' : '登 录' }}
          </button>

          
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMessageStore } from '../stores/message'

const router = useRouter()
const messageStore = useMessageStore()

const loading = ref(false)
const rememberMe = ref(true)

const form = reactive({
  username: '',
  password: ''
})

const handleLogin = () => {
  if (!form.username.trim()) {
    messageStore.showMessage('请输入用户名', 'warning')
    return
  }

  if (!form.password.trim()) {
    messageStore.showMessage('请输入密码', 'warning')
    return
  }

  loading.value = true

  setTimeout(() => {
    if (form.username === 'admin' && form.password === '123456') {
      messageStore.showMessage('登录成功，正在进入系统', 'success')
      localStorage.setItem('demo_token', 'logged_in')
      localStorage.setItem('demo_user', form.username)
      router.push('/home')
    } else {
      messageStore.showMessage('用户名或密码错误', 'error')
    }

    loading.value = false
  }, 700)
}
</script>

<style scoped>
.login-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background: linear-gradient(135deg, #eaf1ff 0%, #f7faff 45%, #eef5ff 100%);
}

.login-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 20%, rgba(33, 107, 255, 0.16), transparent 28%),
    radial-gradient(circle at 80% 30%, rgba(255, 159, 47, 0.14), transparent 24%),
    radial-gradient(circle at 70% 75%, rgba(79, 174, 107, 0.12), transparent 25%);
}

.login-container {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  align-items: center;
  padding: 40px 70px;
  gap: 36px;
}

.login-left {
  color: var(--color-text-main);
}

.brand-box {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 42px;
}

.brand-icon {
  width: 72px;
  height: 72px;
  border-radius: 22px;
  background: linear-gradient(135deg, #216bff, #5b8cff);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 34px;
  box-shadow: 0 10px 26px rgba(33, 107, 255, 0.24);
}

.brand-box h1 {
  margin: 0 0 8px;
  font-size: 36px;
  color: var(--color-text-main);
}

.brand-box p {
  margin: 0;
  font-size: 16px;
  color: var(--color-text-secondary);
}

.intro-box {
  max-width: 520px;
  background: rgba(255, 255, 255, 0.68);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 24px;
  padding: 28px 30px;
  box-shadow: 0 14px 40px rgba(18, 38, 63, 0.08);
}

.intro-box h2 {
  margin: 0 0 16px;
  font-size: 28px;
}

.intro-box ul {
  margin: 0;
  padding-left: 22px;
  line-height: 2;
  font-size: 16px;
  color: var(--color-text-regular);
}

.login-right {
  display: flex;
  justify-content: center;
}

.login-card {
  width: 100%;
  max-width: 430px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 26px;
  padding: 34px 30px 28px;
  box-shadow: 0 18px 46px rgba(18, 38, 63, 0.14);
}

.login-card h2 {
  margin: 0 0 8px;
  font-size: 28px;
  color: var(--color-text-main);
}

.sub-text {
  margin: 0 0 24px;
  font-size: 14px;
  color: var(--color-text-secondary);
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;
}

.form-item label {
  font-size: 14px;
  color: #5b6b84;
}

.form-item input {
  height: 46px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 0 14px;
  font-size: 14px;
  background: #fff;
  outline: none;
  transition: 0.2s ease;
}

.form-item input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(33, 107, 255, 0.08);
}

.remember-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.remember-box {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--color-text-regular);
}

.hint-text {
  font-size: 13px;
  color: var(--color-text-secondary);
}

.login-btn {
  width: 100%;
  height: 46px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #216bff, #5b8cff);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.login-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(33, 107, 255, 0.22);
}

.login-btn:disabled {
  opacity: 0.75;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.demo-box {
  margin-top: 18px;
  padding: 14px 16px;
  border-radius: 14px;
  background: #f5f8fe;
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.8;
}

@media (max-width: 1100px) {
  .login-container {
    grid-template-columns: 1fr;
    padding: 36px 24px;
  }

  .login-left {
    display: none;
  }
}

@media (max-width: 768px) {
  .login-card {
    padding: 28px 20px 24px;
    border-radius: 20px;
  }

  .login-card h2 {
    font-size: 24px;
  }
}
</style>