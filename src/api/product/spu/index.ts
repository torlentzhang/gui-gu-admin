import request from '@/utils/request'
import type { SpuListResponse, SpuListRequest } from '@/types/product/spu'

enum API {
  //获取已有的SPU数据
  SPU_LIST = '/product/spu/spu-list',
}
/**
 * 获取已有的SPU数据
 * @param data 分页参数
 * @returns 返回SPU数据
 */
export const reqSpuList = (data: SpuListRequest) => {
  return request.get<void, SpuListResponse>(API.SPU_LIST, { params: { ...data } })
}
