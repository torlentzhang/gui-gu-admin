import type { PermissionDataTree } from '../permission'
import type { RestfulRes } from '@/types'
import { PermissionType } from '../permission'

/** 菜单数据类型比PermissionDataTree多一个permissionValue字段 */
export interface MenuDataTree extends PermissionDataTree {
  permissionValue?: string
}
/** 权限类型标签 */
export const permissionTypeLabels: Record<PermissionType, string> = {
  [PermissionType.MENU]: '菜单',
  [PermissionType.BUTTON]: '按钮',
}
/** 权限类型列表,枚举值为value */
export const permissionTypeList = Object.keys(PermissionType)

export type MenuDataTreeRes = RestfulRes<MenuDataTree[]> // 全部菜单数据的响应
export type AddMenuRes = RestfulRes<MenuDataTree> // 添加菜单的响应
export type UpdateMenuRes = RestfulRes<MenuDataTree> // 更新菜单的响应
export type DeleteMenuRes = RestfulRes<void> // 删除菜单的响应
