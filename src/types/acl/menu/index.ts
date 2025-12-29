import type { PermissionDataTree } from '../permission'
import type { RestfulRes } from '@/types'

/** 菜单数据类型比PermissionDataTree多一个permissionValue字段 */
export interface MenuDataTree extends PermissionDataTree {
  permissionValue?: string
}

export type MenuDataTreeRes = RestfulRes<MenuDataTree[]> // 全部菜单数据的响应
