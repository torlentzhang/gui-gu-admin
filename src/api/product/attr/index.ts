// 属性相关接口
import request from '@/utils/request'
import type {
  GetCategory1ListResponse,
  GetCategory2ListRequest,
  GetCategory2ListResponse,
  GetCategory3ListRequest,
  GetCategory3ListResponse,
  GetAttrValueListRequest,
  GetAttrValueListResponse,
  AddOrUpdateAttrRequest,
  AddOrUpdateAttrResponse,
} from '@/types/product/attr'

const API = {
  // 获取一级分类列表
  CATEGORY1_LIST: '/product/attr/category1',
  // 获取二级分类列表
  CATEGORY2_LIST: '/product/attr/category2',
  // 获取三级分类列表
  CATEGORY3_LIST: '/product/attr/category3',
  // 获取属性值列表
  ATTR_VALUE_LIST: '/product/attr/value-list',
  // 新增属性
  ADD_ATTR: '/product/attr/add-update',
}

/**
 * 获取一级分类列表
 * @returns 返回一级分类数据
 */
export const reqCategory1List = () => {
  return request.get<void, GetCategory1ListResponse>(API.CATEGORY1_LIST)
}

/**
 * 获取二级分类列表
 * @param category1Id 一级分类ID
 * @returns 返回二级分类数据
 */
export const reqCategory2List = (category1Id: number) => {
  return request.get<GetCategory2ListRequest, GetCategory2ListResponse>(API.CATEGORY2_LIST + category1Id)
}

/**
 * 获取三级分类列表
 * @param category2Id 二级分类ID
 * @returns 返回三级分类数据
 */
export const reqCategory3List = (category2Id: number) => {
  return request.get<GetCategory3ListRequest, GetCategory3ListResponse>(API.CATEGORY3_LIST + category2Id)
}

/**
 * 获取属性值列表
 * @param category1Id 一级分类ID
 * @param category2Id 二级分类ID
 * @param category3Id 三级分类ID
 * @returns 返回属性值数据
 */
export const reqAttrValueList = (category1Id: number | string, category2Id: number | string, category3Id: number | string) => {
  return request.get<GetAttrValueListRequest, GetAttrValueListResponse>(API.ATTR_VALUE_LIST, {
    params: {
      category1Id,
      category2Id,
      category3Id,
    },
  })
}

/**
 * 新增属性
 * @param data 新增或更新属性数据
 * @returns 返回新增或更新属性数据
 */
export const reqAddOrUpdateAttr = (data: AddOrUpdateAttrRequest) => {
  return request.post<AddOrUpdateAttrRequest, AddOrUpdateAttrResponse>(API.ADD_ATTR, data)
}
