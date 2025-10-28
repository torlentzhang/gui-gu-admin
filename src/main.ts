import { createApp } from 'vue'
import App from '@/App.vue'

import '@/styles/index.scss' // 引入全局样式
import globalComponents from '@/components' //引入自定义插件：全局注册组件
import router from '@/router' // 引入路由

// 引入三方插件和库
import ElementPlus from 'element-plus' // element-plus
import 'element-plus/dist/index.css' // element-plus样式
import zhCn from 'element-plus/es/locale/lang/zh-cn' // element-plus中文语言包
import pinia from '@/store'
import 'virtual:svg-icons-register' // 引入svg注册插件

const app = createApp(App) // 创建app

app.use(globalComponents) // 使用自定义插件
app.use(ElementPlus, { locale: zhCn }) // 使用element-plus,配置为中文
app.use(router) // 使用路由
app.use(pinia)

app.mount('#app') // 挂载
