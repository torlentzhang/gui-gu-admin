export interface RestfulRes<T> {
  code: number
  data: T
  message: string
}

export interface queryByPageRes<T> {
  pageNum: number
  pageSize: number
  total: number
  records: T[]
}

export interface queryByPageReq {
  pageNum: number
  pageSize: number
}
