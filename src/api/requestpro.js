import axios from 'axios'
import { useMessageStore } from '../stores/message'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  timeout: 10000
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('demo_token')

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    const res = response.data

    
    if (res && typeof res === 'object' && 'code' in res) {
      if (res.code === 200 || res.code === 0) {
        return res.data
      }

      const messageStore = useMessageStore()
      messageStore.showMessage(res.message || '请求失败', 'error')

      return Promise.reject(res)
    }

    return res
  },
  (error) => {
    const messageStore = useMessageStore()

    if (error.response) {
      const status = error.response.status

      if (status === 401) {
        messageStore.showMessage('登录状态已失效，请重新登录', 'warning')
        localStorage.removeItem('demo_token')
        window.location.href = '/login'
      } else if (status === 404) {
        messageStore.showMessage('接口地址不存在', 'error')
      } else if (status === 500) {
        messageStore.showMessage('服务器内部错误', 'error')
      } else {
        messageStore.showMessage(`请求错误：${status}`, 'error')
      }
    } else if (error.code === 'ECONNABORTED') {
      messageStore.showMessage('请求超时，请稍后重试', 'error')
    } else {
      messageStore.showMessage('无法连接后端服务', 'error')
    }

    return Promise.reject(error)
  }
)

export default request