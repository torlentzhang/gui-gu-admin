import type { RestfulRes } from '@/types/restfulApi'

// 定义用户信息类型
export interface UserInfo {
  userId: number
  avatar: string
  username: string
  password: string
  desc: string
  roles: string[]
  buttons: string[]
  routes: string[]
}

// restfulApi 定义的登录响应
export type LoginResponse = RestfulRes<{ token?: string }> // 登录响应
export type UserInfoResponse = RestfulRes<{ checkUser: UserInfo }> // 用户信息响应
export type UserLoginoutResponse = RestfulRes<void> // 登出响应s

// 登录请求
export interface LoginRequest {
  username: string
  password: string
}
