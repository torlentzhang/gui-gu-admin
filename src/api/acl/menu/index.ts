import request from '@/utils/request'
import type {
  MenuDataTreeRes,
  MenuDataTree,
  AddMenuRes,
  UpdateMenuRes,
  DeleteMenuRes,
} from '@/types/acl/menu'

enum Api {
  /** 获取全部菜单数据 */
  getMenuList = '/acl/menu/list',
  /** 添加菜单 */
  addMenu = '/acl/menu/add',
  /** 更新菜单 */
  updateMenu = '/acl/menu/update',
  /** 删除菜单 */
  deleteMenu = '/acl/menu/delete/:id',
}

/** 获取全部菜单数据
 * @returns 全部菜单数据的响应
 */
export const getMenuList = () => {
  return request.get<void, MenuDataTreeRes>(Api.getMenuList)
}

/** 添加菜单
 * @param menu 菜单数据
 * @returns 添加菜单的响应
 */
export const addMenu = (menu: MenuDataTree) => {
  return request.post<void, AddMenuRes>(Api.addMenu, menu)
}

/** 更新菜单
 * @param menu 菜单数据
 * @returns 更新菜单的响应
 */
export const updateMenu = (menu: MenuDataTree) => {
  return request.put<void, UpdateMenuRes>(Api.updateMenu, menu)
}

/** 删除菜单
 * @param id 菜单ID
 * @returns 删除菜单的响应
 */
export const deleteMenu = (id: string) => {
  return request.delete<void, DeleteMenuRes>(Api.deleteMenu.replace(':id', id))
}
