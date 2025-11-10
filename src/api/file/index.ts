import request from '@/utils/request'
import type { uploadLogoImgRequest, uploadLogoImgResponse } from '@/types/file'

const API = {
  UPLOAD_IMG_URL: '/file/upload/logo',
}

/**
 * 上传 Logo 图片
 * @param data 上传图片请求参数
 * @returns 上传成功后的响应数据
 */
export const reqUploadImg = (data: uploadLogoImgRequest) => {
  return request.post<uploadLogoImgRequest, uploadLogoImgResponse>(API.UPLOAD_IMG_URL, data)
}
