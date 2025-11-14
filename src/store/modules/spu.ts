import { defineStore } from 'pinia'

import { reqSpuList } from '@/api/product/spu'
// 引入类型定义
import type { SpuStore } from '@/store/modules/types'
import type { SpuListRequest } from '@/types/product/spu'

export const useSpuStore = defineStore('SpuStore', {
  state: (): SpuStore => ({
    spuFormMode: 'show',
    spuList: [],
    total: 0,
  }),
  actions: {
    async getSpuList(data: SpuListRequest) {
      const res = await reqSpuList(data)
      if (res.code === 200) {
        this.spuList = res.data.records
        this.total = res.data.total
      }
    },
  },
  getters: {},
})
