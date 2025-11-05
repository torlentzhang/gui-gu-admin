import router from '@/router/index'
import nprogress from 'nprogress'
import 'nprogress/nprogress.css'
import pinia from '@/store/index'
import { ElNotification } from 'element-plus'

import useUserStore from './store/modules/user'
import { DELETE_TOKEN } from './utils/token'

const userStore = useUserStore(pinia)

// 全局前置导航守卫
router.beforeEach(async (to, _, next) => {
  nprogress.start()
  const token = userStore.token
  const username = userStore.username
  // 判断是否登录（token）
  if (token) {
    if (to.path === '/login') {
      // 登录后无法前往登录页面
      next('/')
    } else {
      // 去其它页面
      // 判断是否获取到用户信息
      if (username) {
        // 有用户信息放行
        next()
      } else {
        // 没有用户信息发送请求获取
        try {
          // 获取成功放行
          await userStore.userInfo()
          next()
        } catch (error) {
          // 获取失败重新登录
          // 只清理本地状态，不调用服务端登出接口，因为token已经无效
          userStore.token = ''
          userStore.username = ''
          userStore.avatar = ''
          DELETE_TOKEN()
          next({ path: '/login', query: { redirect: to.path } })
          ElNotification({
            type: 'error',
            message: (error as Error).message || 'Token失效请重新登录',
          })
        }
      }
    }
  } else {
    // 没有登录直接跳转登录页
    if (to.path === '/login') {
      next()
    } else {
      next('/login')
    }
  }
})
// 全局后置导航守卫
router.afterEach((to) => {
  document.title = to.meta.title as string // 设置页面标题
  nprogress.done()
})
