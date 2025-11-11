import type { RestfulRes } from '@/types/restfulApi'

// 基础分类接口
export interface Category1 {
  id: number
  name: string
}
export interface Category2 extends Category1 {
  category2Id: number
}
export interface Category3 extends Category2 {
  category3Id: number
}

// API响应类型定义
export type GetCategory1ListResponse = RestfulRes<Category1[]> // 一级分类列表响应
export type GetCategory2ListResponse = RestfulRes<Category2[]> // 二级分类列表响应
export type GetCategory3ListResponse = RestfulRes<Category3[]> // 三级分类列表响应

// API请求接口定义
// 根据一级分类ID查询二级分类
export interface GetCategory2ListRequest {
  category1Id: number
}
// 根据二级分类ID查询三级分类
export interface GetCategory3ListRequest {
  category2Id: number
}
