import { defineStore } from 'pinia'

import { reqSpuList } from '@/api/product/spu'
// 引入类型定义
import type { SpuStore } from '@/store/modules/types'
import type { SpuListRequest, SpuData } from '@/types/product/spu'

export const useSpuStore = defineStore('SpuStore', {
  state: (): SpuStore => ({
    formMode: '',
    spuList: [],
    total: 0,
    spuData: {} as SpuData,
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
