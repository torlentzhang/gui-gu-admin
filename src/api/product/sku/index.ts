import request from '@/utils/request'
import type { skuData, AddSkuResponse } from '@/types/product/sku'

enum API {
  ADD_SKU = '/product/sku/add',
}

/**
 * 新增 SKU
 * @param data SKU 数据
 * @returns 新增结果
 */
export const reqAddSku = (data: skuData) => {
  return request.post<void, AddSkuResponse>(API.ADD_SKU, data)
}
