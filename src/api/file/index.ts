import request from '@/utils/request'
import type { UploadImgRequest, UploadImgResponse } from '@/types/file'

enum API {
  // 上传 图片
  UPLOAD_IMG_URL = '/file/upload/image',
}

/**
 * 上传图片
 * @param data 上传图片请求参数
 * @returns 上传成功后的响应数据
 */
export const reqUploadImg = (data: UploadImgRequest) => {
  return request.post<UploadImgRequest, UploadImgResponse>(API.UPLOAD_IMG_URL, data)
}
