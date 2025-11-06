import request from '@/utils/request' // 引入封装的axios

import type { getTrademarkRequest, getTrademarkResponse } from '@/types/product/tradmark'

const API = {
  TRADMARK_URL: '/product/trademark/getList',
}

export const reqGetTradmarkList = (page: number, limit: number) => {
  return request.get<getTrademarkRequest, getTrademarkResponse>(API.TRADMARK_URL, {
    params: {
      page,
      limit,
    },
  })
}
