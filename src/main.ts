import { createApp } from 'vue'
import App from '@/App.vue'

import '@/styles/index.scss' // 引入全局样式
import globalComponents from '@/components' //引入自定义插件：全局注册组件
import directives from '@/utils/directive' // 引入自定义指令
import router from '@/router' // 引入路由
import '@/permission' // 引入权限控制

// 引入三方插件和库
import ElementPlus from 'element-plus' // element-plus
import 'element-plus/dist/index.css' // element-plus样式
import zhCn from 'element-plus/es/locale/lang/zh-cn' // element-plus中文语言包
import * as ElementPlusIconsVue from '@element-plus/icons-vue' // element-plus图标库
import pinia from '@/store' // 引入pinia状态管理
import 'virtual:svg-icons-register' // 引入svg注册插件
import 'element-plus/theme-chalk/dark/css-vars.css' //引入element-plus暗黑模式

const app = createApp(App) // 创建app

app.use(globalComponents) // 使用自定义插件
app.use(ElementPlus, { locale: zhCn }) // 使用element-plus,配置为中文
// 全局注册element-plus图标组件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.use(router) // 使用路由
app.use(pinia) // 使用pinia状态管理
directives.registerDirectives(app) // 注册自定义指令

app.mount('#app') // 挂载
