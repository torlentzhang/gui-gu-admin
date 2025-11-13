import request from '@/utils/request'
import type { UploadLogoImgRequest, UploadLogoImgResponse } from '@/types/file'

enum API {
  // 上传 Logo 图片
  UPLOAD_IMG_URL = '/file/upload/logo',
}

/**
 * 上传 Logo 图片
 * @param data 上传图片请求参数
 * @returns 上传成功后的响应数据
 */
export const reqUploadImg = (data: UploadLogoImgRequest) => {
  return request.post<UploadLogoImgRequest, UploadLogoImgResponse>(API.UPLOAD_IMG_URL, data)
}
