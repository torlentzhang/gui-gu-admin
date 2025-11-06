export interface trademark {
  id: number
  name: string
  logoUrl: string
  createTime: string
  updateTime: string
}
export interface getTrademarkRequest {
  currentPage: number
  pageSize: number
}

export interface getTrademarkResponse {
  code: number
  data: {
    message: string
    records: trademark[] // 品牌列表
    total: number // 品牌总数
    currentPage: number // 当前页码
    pageSize: number // 每页显示数量
  }
  message: string
}
