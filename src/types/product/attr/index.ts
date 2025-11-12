import type { RestfulRes } from '@/types/restfulApi'

// 基础分类接口
// 一级分类接口
export interface Category1 {
  id: number
  name: string
}
// 二级分类接口
export interface Category2 extends Category1 {
  category2Id: number
}
// 三级分类接口
export interface Category3 extends Category2 {
  category3Id: number
}
// 定义属性接口
export interface AttrData {
  id: number
  attrName: string
  categoryId: number
  categoryLevel: number
  attrValueList: AttrValue[]
}
// 定义属性值接口
export interface AttrValue {
  id: number
  valueName: string
  attrId: number
  isEdit?: boolean
}

// API响应类型定义
export type GetCategory1ListResponse = RestfulRes<Category1[]> // 一级分类列表响应
export type GetCategory2ListResponse = RestfulRes<Category2[]> // 二级分类列表响应
export type GetCategory3ListResponse = RestfulRes<Category3[]> // 三级分类列表响应
export type GetAttrValueListResponse = RestfulRes<AttrData[]> // 属性值列表响应
export type AddOrUpdateAttrResponse = RestfulRes<AttrValue[]> // 新增属性响应

// API请求接口定义
// 根据一级分类ID查询二级分类
export interface GetCategory2ListRequest {
  category1Id: number
}
// 根据二级分类ID查询三级分类
export interface GetCategory3ListRequest {
  category2Id: number
}

// 根据分类ID查询属性值列表
export interface GetAttrValueListRequest {
  category1Id: number
  category2Id: number
  category3Id: number
}

export interface AddOrUpdateAttrRequest {
  attrName: string // 新增属性名称
  attrValueList: { valueName: string; isEdit?: boolean }[] // 新增属性值列表
  categoryId: number | string // 分类ID
  categoryLevel: number // 分类级别
  id?: number // 更新的属性ID
  attrId?: number // 更新的属性值ID
}
