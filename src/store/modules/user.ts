import { defineStore } from 'pinia' // 引入定义store的方法
import { reqLogin, reqUserInfo, reqUserLoginout } from '@/api/user' // 引入登录接口请求方法
import { GET_TOKEN, SET_TOKEN, DELETE_TOKEN } from '@/utils/token'

import type { LoginRequest } from '@/types' // 引入登录请求数据类型
import type { UserState } from '@/store/modules/types' // 引入用户状态数据类型

const useUserStore = defineStore('UserStore', {
  // 数据
  state: (): UserState => {
    return {
      token: GET_TOKEN(),
      avatar: '',
      username: '',
    }
  },
  // 逻辑
  actions: {
    /**
     * 用户登录功能
     * @param loginForm 登录表单数据，包含用户名和密码
     * @returns 登录成功则解析为undefined，失败则拒绝并返回错误信息
     */
    async userLogin(loginForm: LoginRequest): Promise<void> {
      try {
        const res = await reqLogin(loginForm)
        if (res.code === 200) {
          this.token = res.data.token as string
          SET_TOKEN(res.data.token as string)
        } else {
          return Promise.reject(new Error(res.data.message || '登录失败'))
        }
      } catch {
        return Promise.reject(new Error('网络错误'))
      }
    },

    /**
     * 获取用户信息功能
     * @returns 获取成功则解析为undefined，失败则拒绝并返回错误信息
     */
    async userInfo(): Promise<void> {
      try {
        const res = await reqUserInfo()
        if (res.code === 200) {
          this.avatar = res.data.checkUser.avatar
          this.username = res.data.checkUser.username
        } else {
          return Promise.reject(new Error(res.data.message || '登录失败'))
        }
      } catch {
        return Promise.reject(new Error('网络异常'))
      }
    },

    /**
     * 用户退出登录功能
     * @returns 退出成功返回消息，失败则拒绝并返回错误信息
     */
    async userLogout() {
      try {
        const res = await reqUserLoginout()
        // 总是清除本地状态以保证安全
        this.username = ''
        this.avatar = ''
        this.token = ''
        DELETE_TOKEN()
        if (res.code === 200) {
          return res.data.message
        } else {
          // 记录日志或进行其他处理
          return Promise.reject(new Error(res.data.message || '本地退出成功，服务端状态同步失败'))
        }
      } catch {
        // 网络错误等情况下也要清理本地状态
        this.username = ''
        this.avatar = ''
        this.token = ''
        DELETE_TOKEN()
        return Promise.reject(new Error('网络异常，仅本地退出成功'))
      }
    },
  },
  // 简化数据
  getters: {},
})

export default useUserStore
