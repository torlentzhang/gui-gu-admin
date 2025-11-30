/* eslint-disable @typescript-eslint/no-explicit-any */
import { v4 as uuidv4 } from 'uuid'

// 存储已登录用户的tokens
const userTokens: Map<string, any> = new Map()

//用户信息数据（不含token）
function createUserList() {
  return [
    {
      userId: 1,
      avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
      username: 'admin',
      password: '111111',
      desc: '平台管理员',
      roles: ['平台管理员'],
      buttons: ['cuser.detail'],
      routes: ['home'],
    },
    {
      userId: 2,
      avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
      username: 'system',
      password: '111111',
      desc: '系统管理员',
      roles: ['系统管理员'],
      buttons: ['cuser.detail', 'cuser.user'],
      routes: ['home'],
    },
  ]
}

export default [
  // 用户登录接口
  {
    url: '/api/user/login', //请求地址
    method: 'post', //请求方式
    response: ({ body }: { body: { username: string; password: string } }) => {
      //获取请求体携带过来的用户名与密码
      const { username, password } = body
      //调用获取用户信息函数,用于判断是否有此用户
      const checkUser = createUserList().find(
        (item) => item.username === username && item.password === password,
      )
      //没有用户返回失败信息
      if (!checkUser) {
        return { code: 201, data: null, message: '账号或者密码不正确' }
      }

      // 为用户生成UUID作为token
      const token = uuidv4()
      // 将token和用户信息关联存储
      userTokens.set(token, { ...checkUser, token })

      //返回成功信息和token
      return { code: 200, data: { token }, message: '登录成功' }
    },
  },
  // 获取用户信息
  {
    url: '/api/user/info',
    method: 'get',
    response: (request: any) => {
      //获取请求头携带token
      const token = request.headers.token
      //从存储中查找用户信息
      const checkUser = userTokens.get(token)
      //没有返回失败的信息
      if (!checkUser) {
        return { code: 201, data: null, message: '获取用户信息失败' }
      }
      //如果有返回成功信息
      return { code: 200, data: { checkUser }, message: '获取用户信息成功' }
    },
  },
  // 用户退出登录接口
  {
    url: '/api/user/loginout',
    method: 'post',
    response: (request: any) => {
      // 获取请求头中的token
      const token = request.headers.token
      // 查找是否存在该token的用户
      const checkUser = userTokens.get(token)
      // 删除token
      userTokens.delete(token)

      // 如果没有找到对应用户，仍然返回成功
      if (!checkUser) {
        return { code: 201, data: null, message: '获取用户信息失败' }
      }
      // 如果找到用户，返回退出成功的消息
      return { code: 200, data: null, message: '退出登录成功' }
    },
  },
]
