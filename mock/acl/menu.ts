import { allPermissions } from './permission'
import { MockMethod } from 'vite-plugin-mock'

// 生成权限值的辅助函数
const generatePermissionValue = (id: number): string => {
  // 简单直接地使用id作为权限值，确保唯一性和有效性
  return `permission_${id}`
}

// 菜单数据转换函数，将权限数据转换为菜单数据格式
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const transformMenuData = (permissions: any[]) => {
  return permissions.map((permission) => {
    const menu = {
      ...permission,
      permissionValue: generatePermissionValue(permission.id, permission.name),
    }
    if (menu.children) {
      menu.children = transformMenuData(menu.children)
    }
    return menu
  })
}
// 转换后的菜单数据
const menuData = transformMenuData(allPermissions)
export default [
  // 获取全部菜单数据
  {
    url: '/api/acl/menu/list',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: menuData,
        message: 'success',
      }
    },
  },
] as MockMethod[]
