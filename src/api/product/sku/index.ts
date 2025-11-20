import request from '@/utils/request'
import type {
  SkuData,
  AddSkuResponse,
  SkuListResponse,
  SkuListByPageResponse,
  ShowSkuListByPageReq,
} from '@/types/product/sku'

enum API {
  ADD_SKU = '/product/sku/add',
  SHOW_SKU_LIST = '/product/sku/list',
  SHOW_SKU_LIST_BY_PAGE = '/product/sku/listByPage',
}

/**
 * 新增 SKU
 * @param data SKU 数据
 * @returns 新增结果
 */
export const reqAddSku = (data: SkuData) => {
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

/**
 * 获取分页SKU列表
 * @param spuId SPU ID
 * @param pageNum 页码
 * @param pageSize 每页数量
 * @returns 分页SKU列表
 */
export const reqShowSkuListByPage = (data: ShowSkuListByPageReq) => {
  return request.get<ShowSkuListByPageReq, SkuListByPageResponse>(API.SHOW_SKU_LIST_BY_PAGE, {
    params: { ...data },
  })
}
