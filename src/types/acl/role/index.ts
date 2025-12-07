import type { RestfulRes } from '@/types/restfulApi'

export interface RoleData {
  id: number // 角色ID
  roleName: string // 角色名称
}

// restful api 响应体
export type RoleListResponse = RestfulRes<RoleData[]> // 角色列表响应体
export type RoleByIdResponse = RestfulRes<RoleData[]> // 根据用户id获取角色响应体
