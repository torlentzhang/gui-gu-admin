import request from '@/utils/request'
import type {
  UserListResponse,
  GetUserListReq,
  AddUserResponse,
  UserDataResponse,
  UserData,
  UpdateUserResponse,
  DeleteUserResponse,
  DeleteUserListResponse,
  DeleteUserListReq,
} from '@/types'

enum API {
  USER_LIST = '/acl/user/list',
  ADD_USER = '/acl/user/add',
  USER_DATA = '/acl/user/data',
  UPDATE_USER = '/acl/user/update',
  DELETE_USER = '/acl/user/delete/:id',
  DELETE_USER_LIST = '/acl/user/delete/batch',
}

/**
 * 获取用户列表
 * @param params 分页查询参数
 * @returns 返回用户列表响应数据
 */
export const getUserList = (params: GetUserListReq) => {
  return request.get<GetUserListReq, UserListResponse>(API.USER_LIST, {
    params,
  })
}

/**
 * 新增用户
 * @param params 新增用户参数
 * @returns 返回新增用户响应数据
 */
export const addUser = (params: UserData) => {
  return request.post<UserData, AddUserResponse>(API.ADD_USER, params)
}

/**
 * 根据用户 ID 获取用户详情数据
 * @param id 用户 ID
 * @returns 返回用户详情响应数据
 */
export const getUserData = (id: number) => {
  return request.get<void, UserDataResponse>(API.USER_DATA + id)
}

/**
 * 更新用户信息
 * @param id 用户ID
 * @param params 用户数据
 * @returns 返回更新用户响应数据
 */
export const updateUser = (params: UserData) => {
  return request.put<UserData, UpdateUserResponse>(API.UPDATE_USER, params)
}

/**
 * 删除用户
 * @param id 用户ID
 * @returns 返回删除用户响应数据
 */
export const deleteUser = (id: number) => {
  return request.delete<void, DeleteUserResponse>(API.DELETE_USER.replace(':id', id.toString()))
}
/**
 * 批量删除用户
 * @param params 删除用户参数
 * @returns 返回批量删除用户响应数据
 */
export const deleteUserList = (params: DeleteUserListReq) => {
  return request.delete<DeleteUserListReq, DeleteUserListResponse>(API.DELETE_USER_LIST, {
    data: params,
  })
}
