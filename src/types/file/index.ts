import type { RestfulRes } from '../restfulApi'
// 图片上传请求参数
export interface UploadLogoImgRequest {
  file: File
}

// 图片上传响应参数
export type UploadLogoImgResponse = RestfulRes<{
  message: string
  logoUrl: string
}>
