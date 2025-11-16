import type { RestfulRes } from '../restfulApi'
// 图片上传请求参数
export interface UploadImgRequest {
  file: File
}

// 图片上传响应参数
export type UploadImgResponse = RestfulRes<{
  message: string
  imgUrl: string
}>
