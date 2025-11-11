import type { RestfulRes } from '@/types/restfulApi'

// 基础分类接口
export interface CategoryObj {
  category1Id: number
  name: string
  category2Id?: number
  category3Id?: number
}

// API响应类型定义 - 使用类型别名替代空接口
export type GetCategory1ListResponse = RestfulRes<CategoryObj[]>
export type GetCategory2ListResponse = RestfulRes<CategoryObj[]>
export type GetCategory3ListResponse = RestfulRes<CategoryObj[]>

// API请求接口定义
// 根据一级分类ID查询二级分类
export interface GetCategory2ListRequest {
  category1Id: number
}
// 根据二级分类ID查询三级分类
export interface GetCategory3ListRequest {
  category2Id: number
}
