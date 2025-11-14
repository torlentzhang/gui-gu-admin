import type { RestfulRes } from '@/types/restfulApi'
// 品牌类型接口
export interface Trademark {
  id: number
  name: string
  logoUrl: string
}

export interface TradmarkList {
  message: string
  records: Trademark[] // 品牌列表
  total: number // 品牌总数
}
export interface TradmarkListByPage extends TradmarkList {
  currentPage: number // 当前页码
  pageSize: number // 每页显示数量
}

// API响应类型定义
export type GetTrademarkByPageResponse = RestfulRes<TradmarkListByPage> // 品牌列表查询响应参数（分页）
export type GetTradmarkListResponse = RestfulRes<TradmarkList> // 品牌列表查询响应参数（全部）
export type AddTrademarkResponse = RestfulRes<Trademark> // 添加品牌响应参数
export type UpdateTrademarkResponse = RestfulRes<Trademark> // 修改品牌响应参数
export type DeleteTrademarkResponse = RestfulRes<null> // 删除品牌响应参数

// 品牌列表查询请求参数
export interface GetTrademarkByPageRequest {
  currentPage: number
  pageSize: number
}
// 添加品牌请求参数
export interface AddTrademarkRequest {
  name: string
  logoUrl: string
}
// 修改品牌请求参数
export interface UpdateTrademarkRequest {
  id: number
  name: string
  logoUrl: string
}
// 删除品牌请求参数
export interface DeleteTrademarkRequest {
  id: number
}
