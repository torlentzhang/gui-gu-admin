import request from '@/utils/request' // 引入封装的axios
// 品牌类型定义
import type {
  GetTrademarkRequest,
  GetTrademarkResponse,
  AddTrademarkRequest,
  AddTrademarkResponse,
  UpdateTrademarkRequest,
  UpdateTrademarkResponse,
  DeleteTrademarkRequest,
  DeleteTrademarkResponse,
} from '@/types/product/tradmark'

// 品牌接口路径
enum API {
  // 获取品牌列表
  TRADMARK_URL = '/product/trademark/getList',
  // 添加品牌
  ADD_TRADMARK_URL = '/product/trademark/add',
  // 更新品牌
  UPDATE_TRADMARK_URL = '/product/trademark/update',
  // 删除品牌
  DELETE_TRADMARK_URL = '/product/trademark/delete',
}
/**
 * 分页获取品牌列表
 * @param currentPage 当前页码
 * @param pageSize 每页条数
 * @returns 返回品牌列表数据
 */
export const reqGetTradmarkList = (currentPage: number, pageSize: number) => {
  return request.get<GetTrademarkRequest, GetTrademarkResponse>(API.TRADMARK_URL, {
    params: {
      currentPage,
      pageSize,
    },
  })
}

/**
 * 添加品牌
 * @param data 品牌数据
 * @returns 返回添加品牌的响应数据
 */
export const reqAddTradmark = (data: AddTrademarkRequest) => {
  return request.post<AddTrademarkRequest, AddTrademarkResponse>(API.ADD_TRADMARK_URL, data)
}
/**
 * 修改品牌
 * @param data 品牌数据
 * @returns 返回修改品牌的响应数据
 */
export const reqUpdateTradmark = (data: UpdateTrademarkRequest) => {
  return request.post<UpdateTrademarkRequest, UpdateTrademarkResponse>(API.UPDATE_TRADMARK_URL, data)
}

/**
 * 删除品牌
 * @param id 品牌ID
 * @returns 返回删除品牌的响应数据
 */
export const reqDeleteTradmark = (id: number) => {
  return request.delete<DeleteTrademarkRequest, DeleteTrademarkResponse>(API.DELETE_TRADMARK_URL, {
    params: {
      id,
    },
  })
}
