import { defineStore } from 'pinia'
import { reqCategory1List, reqCategory2List, reqCategory3List } from '@/api/product/attr'
// 引入分类接口
import type { CategoryStore } from '@/store/modules/types'
// 定义分类模块的Pinia store
export const useCategoryStore = defineStore('CategoryStore', {
  state: (): CategoryStore => ({
    category1Id: '', // 当前选中的一级分类ID
    category1List: [], // 一级分类列表
    category2Id: '', // 当前选中的二级分类ID
    category2List: [], // 二级分类列表
    category3Id: '', // 当前选中的三级分类ID
    category3List: [], // 三级分类列表
  }),
  actions: {
    // 设置一级分类列表
    async setCategory1List() {
      const res = await reqCategory1List()
      if (res.code === 200) {
        this.category1List = res.data
      }
    },
    // 设置二级分类列表
    async setCategory2List() {
      const res = await reqCategory2List(this.category1Id as number)
      if (res.code === 200) {
        this.category2List = res.data
      }
    },
    // 设置三级分类列表
    async setCategory3List() {
      const res = await reqCategory3List(this.category2Id as number)
      if (res.code === 200) {
        this.category3List = res.data
      }
    },
  },
  getters: {},
})
