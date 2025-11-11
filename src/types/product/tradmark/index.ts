// 品牌实体类
export interface Trademark {
  id: number
  name: string
  logoUrl: string
  createTime: string
  updateTime: string
}
// 品牌列表查询请求参数
export interface getTrademarkRequest {
  currentPage: number
  pageSize: number
}
// 品牌列表查询响应参数
export interface getTrademarkResponse {
  code: number
  data: {
    message: string
    records: Trademark[] // 品牌列表
    total: number // 品牌总数
    currentPage: number // 当前页码
    pageSize: number // 每页显示数量
  }
  message: string
}

// 添加品牌请求参数
export interface addTrademarkRequest {
  name: string
  logoUrl: string
}
// 添加品牌响应参数
export interface addTrademarkResponse {
  code: number
  data: Trademark
  message: string
}

// 修改品牌请求参数
export interface updateTrademarkRequest {
  id: number
  name: string
  logoUrl: string
}
// 修改品牌响应参数
export interface updateTrademarkResponse {
  code: number
  data: Trademark
  message: string
}

// 删除品牌请求参数
export interface deleteTrademarkRequest {
  id: number
}
// 删除品牌响应参数
export interface deleteTrademarkResponse {
  code: number
  data: null
  message: string
}
