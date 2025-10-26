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
  token: string
}

// 登录请求
export interface LoginRequest {
  username: string
  password: string
}
// 获取用户信息请求
export interface UserInfoRequest {
  body: LoginRequest
  headers: {
    token?: string
  }
}
// 登录响应
export interface LoginResponse {
  code: number
  data: {
    token?: string
    message?: string
  }
}
// 用户信息响应
export interface UserInfoResponse {
  code: number
  data: {
    checkUser?: UserInfo
    message?: string
  }
}
