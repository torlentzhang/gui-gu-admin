// 图片上传请求参数
export interface uploadLogoImgRequest {
  file: File
}

// 文件上传响应参数
export interface uploadLogoImgResponse {
  code: number
  data: {
    message: string
    logoUrl: string
  }
  message: string
}
