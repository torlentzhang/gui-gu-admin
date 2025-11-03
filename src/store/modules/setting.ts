// 此仓库定义layout中的页面状态控制变量
import { defineStore } from 'pinia'

const useLayoutSettingStore = defineStore('SettingStore', {
  state: () => {
    return {
      isFold: false,
    }
  },
  actions: {
    changeFold() {
      this.isFold = !this.isFold
    },
  },
})

export default useLayoutSettingStore
