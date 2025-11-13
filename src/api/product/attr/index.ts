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
  AddOrUpdateAttrResponse,
  AttrData,
  DeleteAttrResponse,
  DeleteAttrValueResponse,
} from '@/types/product/attr'

enum API {
  // 获取一级分类列表
  CATEGORY1_LIST = '/product/attr/category1',
  // 获取二级分类列表
  CATEGORY2_LIST = '/product/attr/category2',
  // 获取三级分类列表
  CATEGORY3_LIST = '/product/attr/category3',
  // 获取属性值列表
  ATTR_VALUE_LIST = '/product/attr/value-list',
  // 新增属性
  ADD_ATTR = '/product/attr/add-update',
  // 删除属性
  DELETE_ATTR = '/product/attr/delete',
  // 删除属性值
  DELETE_ATTR_VALUE = '/product/attr/value/delete',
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
export const reqAttrList = (data: GetAttrValueListRequest) => {
  return request.get<GetAttrValueListRequest, GetAttrValueListResponse>(API.ATTR_VALUE_LIST, {
    params: {
      category1Id: data.category1Id,
      category2Id: data.category2Id,
      category3Id: data.category3Id,
    },
  })
}

/**
 * 新增属性
 * @param data 新增或更新属性数据
 * @returns 返回新增或更新属性数据
 */
export const reqAddOrUpdateAttr = (data: AttrData) => {
  return request.post<AttrData, AddOrUpdateAttrResponse>(API.ADD_ATTR, data)
}

/**
 * 删除属性
 * @param attrId 属性ID
 * @returns 返回删除属性数据
 */
export const reqDeleteAttr = (id: number) => {
  return request.delete<void, DeleteAttrResponse>(API.DELETE_ATTR + id)
}

/**
 * 删除属性值
 * @param attrValueId 属性值ID
 * @returns 返回删除属性值数据
 */
export const reqDeleteAttrValue = (id: number) => {
  return request.delete<void, DeleteAttrValueResponse>(API.DELETE_ATTR_VALUE + id)
}
