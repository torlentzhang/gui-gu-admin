import request from '@/utils/request'
import type {
  RoleData,
  RoleListResponse,
  RoleByIdResponse,
  AssignRoleRequest,
  AssignRoleResponse,
  RoleListRequestByPage,
  RoleListResponseByPage,
  AddRoleResponse,
  UpdateRoleResponse,
  DeleteRoleResponse,
} from '@/types'

// 枚举api地址
enum API {
  ROLE_LIST = '/acl/role/list', // 获取角色列表（全部）
  ROLE_BY_ID = '/acl/role/data/:id', // 根据角色id获取角色详情
  ASSIGN_ROLE = '/acl/role/add/:userId', // 给用户分配角色
  ROLE_LIST_BY_PAGE = '/acl/role/listByPage', // 获取角色列表（分页）
  ADD_ROLE = '/acl/role/add', // 添加角色
  UPDATE_ROLE = '/acl/role/update', // 更新角色
  DELETE_ROLE = '/acl/role/delete/:id', // 删除角色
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
 * 给用户分配角色
 * @param userId - 用户id
 * @param data - 给用户分配角色请求体
 * @returns {Promise<AssignRoleResponse>} 给用户分配角色响应体
 */
export const assignRoleByUserId = (userId: number, data: AssignRoleRequest) => {
  return request.post<AssignRoleRequest, AssignRoleResponse>(
    API.ASSIGN_ROLE.replace(':userId', userId.toString()),
    data,
  )
}

/**
 * 获取角色列表（分页）
 * @param params - 分页查询角色列表请求体
 * @returns {Promise<RoleListResponseByPage>} 角色列表数据（分页）
 */
export const getRoleListByPage = (params: RoleListRequestByPage) => {
  return request.get<RoleListRequestByPage, RoleListResponseByPage>(API.ROLE_LIST_BY_PAGE, {
    params: params,
  })
}

/**
 * 添加角色
 * @param data - 添加角色请求体
 * @returns {Promise<AddRoleResponse>} 添加角色响应体
 */
export const addRole = (data: RoleData) => {
  return request.post<RoleData, AddRoleResponse>(API.ADD_ROLE, data)
}

/**
 * 更新角色
 * @param id - 角色id
 * @param data - 更新角色请求体
 * @returns {Promise<AddRoleResponse>} 更新角色响应体
 */
export const updateRole = (data: RoleData) => {
  return request.put<RoleData, UpdateRoleResponse>(API.UPDATE_ROLE, data)
}

/**
 * 删除角色
 * @param id - 角色id
 * @returns {Promise<DeleteRoleResponse>} 删除角色响应体
 */
export const deleteRole = (id: number) => {
  return request.delete<void, DeleteRoleResponse>(API.DELETE_ROLE.replace(':id', id.toString()))
}
