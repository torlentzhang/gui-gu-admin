import { createApp } from 'vue'
import App from '@/App.vue'

import ElementPlus from 'element-plus' // element-plus
import 'element-plus/dist/index.css' // element-plus样式
import zhCn from 'element-plus/es/locale/lang/zh-cn' // element-plus中文语言包

const app = createApp(App) // 创建app
// 使用element-plus
app.use(ElementPlus, {
  locale: zhCn,
})
console.log('========>', import.meta.env)
app.mount('#app') // 挂载
