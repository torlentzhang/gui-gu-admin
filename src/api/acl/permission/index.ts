import request from '@/utils/request'
import type {
  PermissionDataTreeRes,
  setPermissionReq,
  setPermissionRes,
} from '@/types/acl/permission'

enum API {
  PERMISSION_LIST = '/acl/permission/list/:role-id',
  SET_PERMISSION = '/acl/permission/set',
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

/**
 * 设置角色的权限
 * @param data 设置权限的请求参数
 * @returns 返回设置后的权限数据（树结构）
 */
export const setPermission = (data: setPermissionReq) => {
  return request.post<setPermissionReq, setPermissionRes>(API.SET_PERMISSION, data)
}
