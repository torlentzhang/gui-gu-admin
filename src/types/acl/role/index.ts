import type { RestfulRes, UserData, queryByPageRes, queryByPageReq } from '@/types'

export interface RoleData {
  id?: number // 角色ID
  roleName: string // 角色名称
  createTime?: string // 创建时间
  updateTime?: string // 更新时间
}

// restful api 响应体
export type RoleListResponse = RestfulRes<RoleData[]> // 角色列表响应体(全部)
export type RoleByIdResponse = RestfulRes<RoleData[]> // 根据用户id获取角色响应体
export type AssignRoleResponse = RestfulRes<UserData> // 给用户分配角色响应体
export type RoleListResponseByPage = RestfulRes<queryByPageRes<RoleData>> // 分页查询角色列表响应体
export type AddRoleResponse = RestfulRes<RoleData> // 给用户添加角色响应体
export type UpdateRoleResponse = RestfulRes<RoleData> // 更新角色响应体
export type DeleteRoleResponse = RestfulRes<void> // 删除角色响应体

// 给用户分配角色请求体
export interface AssignRoleRequest {
  rolesId: number[] // 角色id列表
}

// 分页查询角色列表请求体
export interface RoleListRequestByPage extends queryByPageReq {
  roleName?: string // 角色名称
}
