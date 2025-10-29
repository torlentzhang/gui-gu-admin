import { createRouter, createWebHashHistory } from 'vue-router' // 引入创建路由的方法

// 引入一级路由
import { constantRoutes } from './routes/firstRoutes'

const router = createRouter({
  history: createWebHashHistory(), // 创建一个hash路由
  routes: constantRoutes,
  scrollBehavior() {
    return { top: 0, left: 0 }
  },
})

export default router
