import request from '@/utils/request'
import type { SpuListRequest, SpuListResponse } from '@/types/product/spu'

enum API {
  //获取已有的SPU数据
  SPU_LIST = '/product/spu',
  // 获取所有SPU品牌列表
  SPU_BRAND_LIST = '/product/spu/brand',
}
/**
 * 获取已有的SPU数据
 * @param params 分页参数
 * @returns 返回SPU数据
 */
export const reqSpuList = (params: SpuListRequest) => {
  return request.get<SpuListRequest, SpuListResponse>(API.SPU_LIST, { params })
}
