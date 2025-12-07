/* eslint-disable @typescript-eslint/no-explicit-any */
import { createRoleList } from './role'
// 生成用户列表数据函数
function createUserList() {
  const userNames = [
    { username: 'admin', name: '张三' },
    { username: 'user1', name: '李四' },
    { username: 'user2', name: '王五' },
    { username: 'user3', name: '赵六' },
    { username: 'user4', name: '刘备' },
    { username: 'user5', name: '关羽' },
    { username: 'user6', name: '张飞' },
    { username: 'user7', name: '诸葛亮' },
    { username: 'user8', name: '黄忠' },
    { username: 'user9', name: '马超' },
    { username: 'user10', name: '赵云' },
    { username: 'user11', name: '魏延' },
    { username: 'user12', name: '曹操' },
    { username: 'user13', name: '曹丕' },
    { username: 'user14', name: '曹植' },
    { username: 'user15', name: '司马懿' },
    { username: 'user16', name: '司马昭' },
    { username: 'user17', name: '许褚' },
    { username: 'user18', name: '徐庶' },
    { username: 'user19', name: '贾诩' },
    { username: 'user20', name: '郭嘉' },
  ]

  const roles = createRoleList()
  return userNames.map((user, index) => {
    // 为每个用户默认分配普通用户角色
    const userRoles: string[] = [roles[roles.length - 1]]
    return {
      id: index + 1,
      username: user.username,
      password: '123456', // 默认密码
      name: user.name,
      phone: `1380013800${index < 10 ? `0${index}` : index}`,
      roleNames: userRoles, // 每个用户现在有一个角色数组
      createTime: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
      updateTime: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    }
  })
}

// 创建用户列表
export const userList = createUserList()

export default [
  // 获取用户列表接口（分页）
  {
    url: '/api/acl/user/list',
    method: 'get',
    response: ({ query }: { query: Record<string, string> }) => {
      const pageNum = +(query.pageNum || '1')
      const pageSize = +(query.pageSize || '5')

      // 计算分页数据
      const startIndex = (pageNum - 1) * pageSize
      const endIndex = startIndex + pageSize
      const paginatedData = userList.slice(startIndex, endIndex)

      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: {
          records: paginatedData,
          total: userList.length,
          pageNum: pageNum,
          pageSize: pageSize,
        },
        message: 'success',
      }
    },
  },
  // 添加用户接口
  {
    url: '/api/acl/user/add',
    method: 'post',
    response: ({ body }: { body: any }) => {
      // 生成新用户ID
      const newId = Math.max(...userList.map((user) => user.id)) + 1
      // 生成随机手机号
      const randomPhone = `138${Math.floor(Math.random() * 100000000)
        .toString()
        .padStart(8, '0')}`
      // 为新用户默认分配普通用户角色
      const userRoles: string[] = ['普通用户']

      // 创建新用户
      const newUser = {
        id: newId,
        username: body.username,
        password: body.password,
        name: body.name,
        phone: randomPhone,
        roleNames: userRoles,
        createTime: new Date().toISOString(),
        updateTime: new Date().toISOString(),
      }
      // 添加到用户列表
      userList.push(newUser)
      // 返回响应
      return {
        code: 200,
        data: {
          message: '添加用户成功',
          ...newUser,
        },
        message: 'success',
      }
    },
  },
  // 根据ID获取用户详情接口
  {
    url: '/api/acl/user/data(\\d+)',
    method: 'get',
    response: (request: any) => {
      // 从URL中提取用户ID
      const match = request.url.match(/data(\d+)/)
      if (!match) {
        return {
          code: 400,
          data: null,
          message: '无效的用户ID',
        }
      }
      const userId = parseInt(match[1], 10)
      // 查找用户
      const user = userList.find((item) => item.id === userId)
      if (!user) {
        return {
          code: 404,
          data: null,
          message: '用户不存在',
        }
      }
      // 返回用户详情
      return {
        code: 200,
        data: {
          ...user,
        },
        message: 'success',
      }
    },
  },
  // 更新用户信息接口
  {
    url: '/api/acl/user/update',
    method: 'put',
    response: ({ body }: { body: any }) => {
      // 从请求体中获取用户ID
      const userId = body.id
      if (!userId) {
        return {
          code: 400,
          data: null,
          message: '无效的用户ID',
        }
      }
      // 查找用户
      const userIndex = userList.findIndex((item) => item.id === userId)
      if (userIndex === -1) {
        return {
          code: 404,
          data: null,
          message: '用户不存在',
        }
      }
      // 更新用户信息
      const updatedUser = {
        ...userList[userIndex],
        ...body,
        updateTime: new Date().toISOString(),
      }
      userList[userIndex] = updatedUser
      // 返回更新后的用户信息
      return {
        code: 200,
        data: {
          message: '更新用户信息成功',
          ...updatedUser,
        },
        message: 'success',
      }
    },
  },
]
