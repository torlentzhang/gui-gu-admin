import request from '@/utils/request'
import type { UserListResponse, queryByPageReq } from '@/types'

enum API {
  USER_LIST = '/acl/user/list',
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
