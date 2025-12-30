/* eslint-disable @typescript-eslint/no-explicit-any */
import { allPermissions } from './permission'
import { MockMethod } from 'vite-plugin-mock'

// 生成权限值的辅助函数
const generatePermissionValue = (id: number): string => {
  // 简单直接地使用id作为权限值，确保唯一性和有效性
  return `permission_${id}`
}

// 菜单数据转换函数，将权限数据转换为菜单数据格式
const transformMenuData = (permissions: any[]) => {
  return permissions.map((permission) => {
    const menu = {
      ...permission,
      permissionValue: generatePermissionValue(permission.id),
    }
    if (menu.children) {
      menu.children = transformMenuData(menu.children)
    }
    return menu
  })
}
// 转换后的菜单数据
const menuData = transformMenuData(allPermissions)

// 递归查找菜单节点
const findMenuNode = (
  id: number,
  menus: any[],
  parent: any[] | null = null,
): { node: any; parent: any[] | null; index: number } | null => {
  for (let i = 0; i < menus.length; i++) {
    const menu = menus[i]
    if (menu.id === id) {
      return { node: menu, parent, index: i }
    }
    if (menu.children && menu.children.length > 0) {
      const result = findMenuNode(id, menu.children, menu.children)
      if (result) {
        return result
      }
    }
  }
  return null
}

// 生成新的菜单ID
let nextId = Math.max(...flattenMenuIds(menuData)) + 1

// 扁平化菜单ID
function flattenMenuIds(menus: any[]): number[] {
  let ids: number[] = []
  menus.forEach((menu) => {
    ids.push(menu.id)
    if (menu.children) {
      ids = ids.concat(flattenMenuIds(menu.children))
    }
  })
  return ids
}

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
  // 添加菜单
  {
    url: '/api/acl/menu/add',
    method: 'post',
    response: (config) => {
      const newMenu = config.body
      newMenu.id = nextId++
      newMenu.permissionValue = generatePermissionValue(newMenu.id)

      if (newMenu.parentId) {
        // 添加到指定父菜单下
        const parentResult = findMenuNode(newMenu.parentId, menuData)
        if (parentResult) {
          if (!parentResult.node.children) {
            parentResult.node.children = []
          }
          parentResult.node.children.push(newMenu)
        }
      } else {
        // 添加为根菜单
        menuData.push(newMenu)
      }

      return {
        code: 200,
        data: newMenu,
        message: '添加成功',
      }
    },
  },
  // 更新菜单
  {
    url: '/api/acl/menu/update',
    method: 'put',
    response: (config) => {
      const updatedMenu = config.body
      const result = findMenuNode(updatedMenu.id, menuData)

      if (result) {
        Object.assign(result.node, updatedMenu)
        return {
          code: 200,
          data: result.node,
          message: '更新成功',
        }
      }

      return {
        code: 404,
        data: null,
        message: '菜单不存在',
      }
    },
  },
  // 删除菜单
  {
    url: '/api/acl/menu/delete/:id',
    method: 'delete',
    response: (config) => {
      const id = parseInt(config.url.split('/').pop() || '0', 10)
      const result = findMenuNode(id, menuData)

      if (result) {
        if (result.parent) {
          // 从父菜单的children中删除
          result.parent.splice(result.index, 1)
        } else {
          // 从根菜单中删除
          menuData.splice(result.index, 1)
        }

        return {
          code: 200,
          data: null,
          message: '删除成功',
        }
      }

      return {
        code: 404,
        data: null,
        message: '菜单不存在',
      }
    },
  },
] as MockMethod[]
