// axios二次封装
import axios from 'axios' // 引入axios
import { ElMessage } from 'element-plus' // 引入element-plus的message
import useUserStore from '@/store/modules/user' // 引入用户store

// 创建axios实例
const request = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API, // 接口地址
  timeout: 1000,
})

// 请求拦截器
request.interceptors.request.use((config) => {
  const userStore = useUserStore()
  const token = userStore.token
  if (token) {
    config.headers.token = token // 设置请求头携带token
  }
  //配置请求头
  return config
})
// 响应拦截器
request.interceptors.response.use(
  // 响应成功
  (response) => {
    return response.data
  },
  // 响应失败
  (error) => {
    let message = ''
    const status = error.response.status
    switch (status) {
      case 401:
        message = 'TOKEN 失效，请重新登录'
        break
      case 403:
        message = '无权限访问'
        break
      case 404:
        message = '请求地址错误'
        break
      case 500:
        message = '服务器故障'
        break
      default:
        message = '网络错误'
        break
    }
    ElMessage({
      type: 'error',
      message,
    })
    return Promise.reject(error)
  },
)

export default request
