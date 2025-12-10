import type { RestfulRes, UserData } from '@/types'

export interface RoleData {
  id: number // 角色ID
  roleName: string // 角色名称
}

// restful api 响应体
export type RoleListResponse = RestfulRes<RoleData[]> // 角色列表响应体
export type RoleByIdResponse = RestfulRes<RoleData[]> // 根据用户id获取角色响应体
export type AddRoleResponse = RestfulRes<UserData> // 给用户添加角色响应体

// 给用户添加角色请求体
export interface AddRoleRequest {
  rolesId: number[] // 角色id列表
}
