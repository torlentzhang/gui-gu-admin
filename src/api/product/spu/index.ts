import request from '@/utils/request'
import type {
  SpuListResponse,
  SpuListRequest,
  SpuSaleAttrResponse,
  SpuBaseSaleAttrResponse,
  AddSpuSaleAttrResponse,
  SpuSaleAttrRequest,
  SpuSaleAttrDeleteRequest,
  SpuSaleAttrDeleteResponse,
} from '@/types/product/spu'

enum API {
  // 获取已有的SPU数据（分页）
  SPU_LIST_URL = '/product/spu/list',
  // 获取某个SPU下的全部的销售属性
  SPU_SALE_ATTR_URL = '/product/spu/sale-attr/list',
  // 获取某个SPU下的基础销售属性（已有）
  SPU_BASE_SALE_ATTR_URL = '/product/spu/sale-attr/base-list',
  // 添加销售属性值
  SPU_SALE_ATTR_VALUE_URL = '/product/spu/sale-attr/add',
  // 删除销售属性值
  SPU_SALE_ATTR_DELETE_URL = '/product/spu/sale-attr/delete',
}
/**
 * 获取已有的SPU数据
 * @param data 分页参数
 * @returns 返回SPU数据
 */
export const reqSpuList = (data: SpuListRequest) => {
  return request.get<void, SpuListResponse>(API.SPU_LIST_URL, { params: { ...data } })
}
/**
 * 获取指定SPU的基础销售属性列表
 * @param spuId SPU编号
 * @returns 返回该SPU下的全部基础销售属性
 */
export const reqSpuBaseSaleAttr = (spuId: number) => {
  return request.get<void, SpuBaseSaleAttrResponse>(API.SPU_BASE_SALE_ATTR_URL + spuId)
}

/**
 * 获取指定SPU的销售属性列表
 * @param spuId SPU编号
 * @returns 返回该SPU下的全部销售属性(销售属性id, 销售属性名称, 销售属性值列表)
 */
export const reqSpuSaleAttr = (spuId: number) => {
  return request.get<void, SpuSaleAttrResponse>(API.SPU_SALE_ATTR_URL + spuId)
}

/**
 * 添加销售属性值
 * @param data 销售属性值数据
 * @returns 返回添加结果
 */
export const reqAddSpuSaleAttr = (data: SpuSaleAttrRequest) => {
  return request.post<SpuSaleAttrRequest, AddSpuSaleAttrResponse>(API.SPU_SALE_ATTR_VALUE_URL, data)
}

/**
 * 删除销售属性值
 * @param data 删除参数
 * @returns 返回删除结果
 */
export const reqDeleteSpuSaleAttr = (data: SpuSaleAttrDeleteRequest) => {
  return request.delete<void, SpuSaleAttrDeleteResponse>(API.SPU_SALE_ATTR_DELETE_URL, { data })
}
