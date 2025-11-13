import request from '@/utils/request' // 引入封装的axios
import type { LoginRequest, LoginResponse, UserInfoResponse, UserLoginoutResponse } from '@/types' // 引入接口类型

// 统一管理接口地址
enum API {
  // 用户登录
  LOGIN_URL = '/user/login',
  // 获取用户信息
  USERINFO_URL = '/user/info',
  // 用户退出登录
  USERLOGINOUT_URL = '/user/loginout',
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
 * @returns 返回用户信息响应结果，包含用户详细信息
 */
export const reqUserInfo = () => {
  return request.get<void, UserInfoResponse>(API.USERINFO_URL)
}

/**
 * 用户退出登录接口
 * @returns 返回退出登录响应结果
 */
export const reqUserLoginout = () => {
  return request.post<void, UserLoginoutResponse>(API.USERLOGINOUT_URL)
}
