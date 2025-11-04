// 此仓库定义layout中的页面状态控制变量
import { defineStore } from 'pinia'
import type { SettingStore } from './types'

const useLayoutSettingStore = defineStore('SettingStore', {
  state: (): SettingStore => {
    return {
      isFold: false, // 菜单折叠状态
      refreshFlag: true, // 页面刷新标识
    }
  },
  actions: {
    // 菜单折叠状态切换
    changeFold() {
      this.isFold = !this.isFold
    },
    // 页面刷新标识切换
    changeRefreshFlag() {
      this.refreshFlag = !this.refreshFlag
    },
  },
})

export default useLayoutSettingStore
