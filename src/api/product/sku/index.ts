import request from '@/utils/request'
import type {
  SkuData,
  AddSkuResponse,
  OnSaleReq,
  OffSaleReq,
  SkuListResponse,
  SkuListByPageResponse,
  ShowSkuListByPageReq,
  SkuDataResponse,
  DeleteSkuResponse,
} from '@/types/product/sku'

enum API {
  ADD_SKU = '/product/sku/add',
  GET_SKU_DATA = '/product/sku/SkuData',
  DELETE_SKU = '/product/sku/delete',
  SHOW_SKU_LIST = '/product/sku/list',
  SHOW_SKU_LIST_BY_PAGE = '/product/sku/listByPage',
  ON_SALE = '/product/sku/onSale',
  OFF_SALE = '/product/sku/offSale',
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
/**
 * 上架SKU
 * @param skuId SKU ID
 * @returns 上架结果
 */
export const reqOnSale = (skuId: number) => {
  return request.put<void, OnSaleReq>(API.ON_SALE + skuId)
}
/**
 * 下架SKU
 * @param skuId SKU ID
 * @returns 下架结果
 */
export const reqOffSale = (skuId: number) => {
  return request.put<void, OffSaleReq>(API.OFF_SALE + skuId)
}

/**
 * 获取skuData
 * @param skuId SKU ID
 * @returns skuData
 */
export const reqGetSkuData = (skuId: number) => {
  return request.get<void, SkuDataResponse>(API.GET_SKU_DATA + skuId)
}

/**
 * 删除SKU
 * @param skuId SKU ID
 * @returns 删除结果
 */
export const reqDeleteSku = (skuId: number) => {
  return request.delete<void, DeleteSkuResponse>(API.DELETE_SKU + skuId)
}
