import type { RestfulRes, queryByPageRes, queryByPageReq } from '@/types/restfulApi'
export interface UserData {
  id?: number // 用户ID
  username: string // 用户名
  password: string // 密码
  name: string // 姓名
  phone?: string // 手机号
  roleNames?: string[] // 角色名称数组
  createTime?: string // 创建时间
  updateTime?: string // 更新时间
}
// restful api 响应体
export type UserListResponse = RestfulRes<queryByPageRes<UserData>> // 用户列表响应体
export type AddUserResponse = RestfulRes<UserData> // 添加用户响应体
export type UserDataResponse = RestfulRes<UserData> // 用户数据响应体
export type UpdateUserResponse = RestfulRes<UserData> // 更新用户响应体
export type DeleteUserResponse = RestfulRes<void> // 删除用户响应体
export type DeleteUserListResponse = RestfulRes<void> // 批量删除用户响应体

// 删除用户列表请求体
export type DeleteUserListReq = {
  userIdList: number[] // 用户ID数组
}
// 查询用户列表请求体
export interface GetUserListReq extends queryByPageReq {
  userName?: string // 搜索参数
}
