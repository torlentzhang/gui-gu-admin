import request from '@/utils/request' // 引入封装的axios

import type { getTrademarkRequest, getTrademarkResponse } from '@/types/product/tradmark'

const API = {
  TRADMARK_URL: '/product/trademark/getList',
}

export const reqGetTradmarkList = (currentPage: number, pageSize: number) => {
  return request.get<getTrademarkRequest, getTrademarkResponse>(API.TRADMARK_URL, {
    params: {
      currentPage,
      pageSize,
    },
  })
}
