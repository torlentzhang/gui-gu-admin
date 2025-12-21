import request from '@/utils/request'
import type { PermissionDataTreeRes } from '@/types/acl/permission'

enum API {
  PERMISSION_LIST = '/acl/permission/list/:role-id',
}

/**
 * 获取指定角色的权限列表
 * @param roleId 角色 ID
 * @returns 返回权限数据（树结构）
 */
export const getPermissionDataTree = (roleId: number) => {
  return request.get<void, PermissionDataTreeRes>(
    API.PERMISSION_LIST.replace(':role-id', roleId.toString()),
  )
}
