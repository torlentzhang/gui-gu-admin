import request from '@/utils/request'
import type { skuData, AddSkuResponse, SkuListResponse } from '@/types/product/sku'

enum API {
  ADD_SKU = '/product/sku/add',
  SHOW_SKU_LIST = '/product/sku/list',
}

/**
 * 新增 SKU
 * @param data SKU 数据
 * @returns 新增结果
 */
export const reqAddSku = (data: skuData) => {
  return request.post<void, AddSkuResponse>(API.ADD_SKU, data)
}

/**
 * 获取SKU列表
 * @param spuId SPU ID
 * @returns SKU列表
 */
export const reqShowSkuList = (spuId: number) => {
  return request.get<void, SkuListResponse>(API.SHOW_SKU_LIST + spuId)
}
