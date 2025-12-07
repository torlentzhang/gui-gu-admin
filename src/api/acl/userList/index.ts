import request from '@/utils/request'
import type {
  UserListResponse,
  queryByPageReq,
  addUserResponse,
  UserDataResponse,
  UserData,
  updateUserResponse,
} from '@/types'

enum API {
  USER_LIST = '/acl/user/list',
  ADD_USER = '/acl/user/add',
  USER_DATA = '/acl/user/data',
  UPDATE_USER = '/acl/user/update',
}

/**
 * 获取用户列表
 * @param params 分页查询参数
 * @returns 返回用户列表响应数据
 */
export const getUserList = (params: queryByPageReq) => {
  return request.get<queryByPageReq, UserListResponse>(API.USER_LIST, {
    params,
  })
}

/**
 * 新增用户
 * @param params 新增用户参数
 * @returns 返回新增用户响应数据
 */
export const addUser = (params: UserData) => {
  return request.post<UserData, addUserResponse>(API.ADD_USER, params)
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
  return request.put<UserData, updateUserResponse>(API.UPDATE_USER, params)
}
