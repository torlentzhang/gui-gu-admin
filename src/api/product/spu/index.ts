import request from '@/utils/request'
import type {
  SpuListResponse,
  SpuListRequest,
  SpuSaleAttrResponse,
  SpuBaseSaleAttrResponse,
  AddOrUpdateSpuResponse,
  AddOrUpdateSpuRequest,
} from '@/types/product/spu'
import type { RestfulRes } from '@/types/restfulApi'

enum API {
  // 获取已有的SPU数据（分页）
  SPU_LIST_URL = '/product/spu/list',
  // 获取某个SPU下的全部的销售属性
  SPU_SALE_ATTR_URL = '/product/spu/sale-attr/list',
  // 获取某个SPU下的基础销售属性（已有）
  SPU_BASE_SALE_ATTR_URL = '/product/spu/sale-attr/base-list',
  // 更新SPU
  SPU_UPDATE_URL = '/product/spu/update',
  // 新增SPU
  SPU_ADD_URL = '/product/spu/add',
  // 删除spu
  SPU_DELETE_URL = '/product/spu/delete',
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
export const reqSpuBaseSaleAttr = () => {
  return request.get<void, SpuBaseSaleAttrResponse>(API.SPU_BASE_SALE_ATTR_URL)
}

/**
 * 获取指定SPU的销售属性列表
 * @param spuId SPU编号
 * @returns 返回该SPU下的全部销售属性(销售属性id, 销售属性名称, 销售属性值列表)
 */
export const reqSpuSaleAttr = (spuId: number | string) => {
  return request.get<void, SpuSaleAttrResponse>(API.SPU_SALE_ATTR_URL + spuId)
}

/**
 * 新增或更新指定SPU
 * @param data 新增或更新数据
 * @returns 返回新增或更新后的SPU数据
 */
export const reqAddOrUpdateSpu = (data: AddOrUpdateSpuRequest) => {
  if (data.id) {
    return request.put<void, AddOrUpdateSpuResponse>(API.SPU_UPDATE_URL, data)
  } else {
    return request.post<void, AddOrUpdateSpuResponse>(API.SPU_ADD_URL, data)
  }
}
/**
 * 删除指定SPU
 * @param spuId SPU编号
 * @returns 返回删除结果
 */
export const reqDeleteSpu = (spuId: number | string) => {
  return request.delete<void, RestfulRes<null>>(API.SPU_DELETE_URL + spuId)
}
