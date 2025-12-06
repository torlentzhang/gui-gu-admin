// 通用响应体
export interface RestfulRes<T> {
  code: number
  data: T
  message: string
}
// 分页查询通用响应体
export interface queryByPageRes<T> {
  pageNum: number // 当前页码
  pageSize: number // 每页记录数
  total: number // 总记录数
  records: T[]
}
// 分页查询通用请求体
export interface queryByPageReq {
  pageNum: number // 当前页码
  pageSize: number // 每页记录数
}
