import type { RestfulRes } from '@/types/restfulApi'
// 品牌类型接口
export interface Trademark {
  id: number
  name: string
  logoUrl: string
  createTime: string
  updateTime: string
}
export interface TradmarkList {
  message: string
  records: Trademark[] // 品牌列表
  total: number // 品牌总数
  currentPage: number // 当前页码
  pageSize: number // 每页显示数量
}

// 品牌列表查询响应参数
export type GetTrademarkResponse = RestfulRes<TradmarkList>
// 添加品牌响应参数
export type AddTrademarkResponse = RestfulRes<Trademark>
// 修改品牌响应参数
export type UpdateTrademarkResponse = RestfulRes<Trademark>
// 删除品牌响应参数
export type DeleteTrademarkResponse = RestfulRes<null>

// 品牌列表查询请求参数
export interface GetTrademarkRequest {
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
