import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '../views/LoginView.vue'
import HomeView from '../views/HomeView.vue'
import DataView from '../views/DataView.vue'
import ForecastView from '../views/ForecastView.vue'
import PvView from '../views/PvView.vue'
import StorageView from '../views/StorageView.vue'
import PurchaseView from '../views/PurchaseView.vue'
import ResultView from '../views/ResultView.vue'
import SettingView from '../views/SettingView.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: LoginView,
    meta: {
      title: '登录',
      subtitle: '请输入账号和密码进入系统',
      breadcrumb: '登录'
    }
  },
  {
    path: '/home',
    component: HomeView,
    meta: {
      title: '系统首页',
      subtitle: '查看平台总体运行状态与今日核心指标',
      breadcrumb: '首页概览'
    }
  },
  {
    path: '/data',
    component: DataView,
    meta: {
      title: '数据管理',
      subtitle: '管理负荷、光伏、电价与储能等基础数据',
      breadcrumb: '数据管理'
    }
  },
  {
    path: '/forecast',
    component: ForecastView,
    meta: {
      title: '负荷预测',
      subtitle: '配置预测参数并查看历史值与预测值对比结果',
      breadcrumb: '负荷预测'
    }
  },
  {
    path: '/pv',
    component: PvView,
    meta: {
      title: '光伏出力',
      subtitle: '查看光伏发电相关数据与出力分析结果',
      breadcrumb: '光伏出力'
    }
  },
  {
    path: '/storage',
    component: StorageView,
    meta: {
      title: '储能调度',
      subtitle: '查看储能运行状态与调度策略',
      breadcrumb: '储能调度'
    }
  },
  {
    path: '/purchase',
    component: PurchaseView,
    meta: {
      title: '购电优化',
      subtitle: '结合预测结果生成分时购电优化方案',
      breadcrumb: '购电优化'
    }
  },
  {
    path: '/result',
    component: ResultView,
    meta: {
      title: '结果分析',
      subtitle: '汇总展示预测、优化与综合评价结果',
      breadcrumb: '结果分析'
    }
  },
  {
    path: '/setting',
    component: SettingView,
    meta: {
      title: '系统设置',
      subtitle: '配置模型参数、电价参数与系统基础信息',
      breadcrumb: '系统设置'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.afterEach((to) => {
  document.title = to.meta.title
    ? `${to.meta.title} - 智慧购电平台`
    : '智慧购电平台'
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('demo_token')

  if (to.path !== '/login' && !token) {
    next('/login')
    return
  }

  if (to.path === '/login' && token) {
    next('/home')
    return
  }

  next()
})

export default router