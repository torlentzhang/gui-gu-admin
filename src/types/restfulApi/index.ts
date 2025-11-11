export interface RestfulRes<T> {
  code: number
  data: T
  message: string
}
