import request from '@/utils/request'
import type {
  RoleListResponse,
  RoleByIdResponse,
  AddRoleResponse,
  AddRoleRequest,
} from '@/types/acl/role'

// 枚举api地址
enum API {
  ROLE_LIST = '/acl/role/list',
  ROLE_BY_ID = '/acl/role/data/:id',
  ADD_ROLE = '/acl/role/add/:userId',
}

/**
 * 获取角色列表
 * @returns {Promise<RoleListResponse>} 角色列表数据
 */
export const getRoleList = () => {
  return request.get<void, RoleListResponse>(API.ROLE_LIST)
}

/**
 * 根据角色id获取角色详情
 * @param id - 角色id
 * @returns {Promise<RoleByIdResponse>} 角色详情数据
 */
export const getRoleById = (id: number) => {
  return request.get<void, RoleByIdResponse>(API.ROLE_BY_ID.replace(':id', id.toString()))
}

/**
 * 给用户添加角色
 * @param userId - 用户id
 * @param data - 给用户添加角色请求体
 * @returns {Promise<AddRoleResponse>} 给用户添加角色响应体
 */
export const addRoleByUserId = (userId: number, data: AddRoleRequest) => {
  return request.post<AddRoleRequest, AddRoleResponse>(
    API.ADD_ROLE.replace(':userId', userId.toString()),
    data,
  )
}
