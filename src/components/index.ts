// 引入全部全局组件
import SvgIcon from './SvgIcon.vue'
import YunCategory from './Categoty/Category.vue'

import { type App } from 'vue' // 引入app类型
//全局对象
const allGlobalComponents = { SvgIcon, YunCategory }

// 对外暴露插件对象
export default {
  install(app: App) {
    // 遍历注册全局组件
    Object.entries(allGlobalComponents).forEach(([name, component]) => {
      app.component(name, component)
    })
  },
}
