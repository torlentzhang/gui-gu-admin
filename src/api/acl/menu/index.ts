import request from '@/utils/request'
import type { MenuDataTreeRes } from '@/types/acl/menu'

enum Api {
  /** 获取全部菜单数据 */
  getMenuList = '/acl/menu/list',
}

/** 获取全部菜单数据
 * @returns 全部菜单数据的响应
 */
export const getMenuList = () => request.get<void, MenuDataTreeRes>(Api.getMenuList)
