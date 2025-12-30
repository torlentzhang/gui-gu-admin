import type { RestfulRes } from '@/types'

/** 权限类型枚举，按钮为1，菜单为2 */
export enum PermissionType {
  BUTTON = 1,
  MENU = 2,
}
/** 权限层级枚举，1为一级，2为二级，3为三级 */
export enum PermissionLevelType {
  first = 1,
  second = 2,
  third = 3,
}
/** 菜单与按钮的权限数据类型 */
export interface PermissionDataTree {
  id?: number
  pid?: number // 权限层级父级id
  name: string
  createTime?: string
  updateTime?: string
  type: PermissionType | ''
  level?: PermissionLevelType
  children?: PermissionDataTree[]
  select?: boolean
}

export type PermissionDataTreeRes = RestfulRes<PermissionDataTree[]> // 全部权限数据的响应
export type setPermissionRes = RestfulRes<PermissionDataTree[]> // 设置权限的响应

/** 设置权限的请求参数类型 */
export type setPermissionReq = {
  roleId: number
  permissionIds: number[]
}
