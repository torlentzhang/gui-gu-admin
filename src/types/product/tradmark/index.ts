export interface trademark {
  id: number
  name: string
  logoUrl: string
}
export interface getTrademarkRequest {
  page: number
  limit: number
}

export interface getTrademarkResponse {
  code: number
  data: {
    message: string
    trademarkList: trademark[]
  }
  message: string
}
