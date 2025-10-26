import request from '@/utils/request' // 引入封装的axios
import type { LoginRequest, LoginResponse, UserInfoRequest, UserInfoResponse } from '@/types' // 引入接口类型

// 统一管理接口地址
const API = {
  LOGIN_URL: '/user/login',
  USERINFO_URL: '/user/info',
}
// 暴露接口方法
/**
 * 用户登录接口
 * @param body 登录请求参数，包含用户名和密码
 * @returns 返回登录响应结果，包含token或错误信息
 */
export const reqLogin = (body: LoginRequest) => {
  return request.post<LoginRequest, LoginResponse>(API.LOGIN_URL, body)
}

/**
 * 获取用户信息接口
 * @param body 用户信息请求参数，包含请求头和登录信息
 * @returns 返回用户信息响应结果，包含用户详细信息
 */
export const reqUserInfo = (body: UserInfoRequest) => {
  return request.post<UserInfoRequest, UserInfoResponse>(API.USERINFO_URL, body)
}
