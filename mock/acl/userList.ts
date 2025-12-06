/* eslint-disable @typescript-eslint/no-explicit-any */
// 生成用户列表数据函数
function createUserList() {
  const userNames = [
    { username: 'admin', name: '管理员' },
    { username: 'user1', name: '用户1' },
    { username: 'user2', name: '用户2' },
    { username: 'user3', name: '用户3' },
    { username: 'user4', name: '用户4' },
    { username: 'user5', name: '用户5' },
    { username: 'user6', name: '用户6' },
    { username: 'user7', name: '用户7' },
    { username: 'user8', name: '用户8' },
    { username: 'user9', name: '用户9' },
    { username: 'user10', name: '用户10' },
    { username: 'user11', name: '用户11' },
    { username: 'user12', name: '用户12' },
    { username: 'user13', name: '用户13' },
    { username: 'user14', name: '用户14' },
    { username: 'user15', name: '用户15' },
    { username: 'user16', name: '用户16' },
    { username: 'user17', name: '用户17' },
    { username: 'user18', name: '用户18' },
    { username: 'user19', name: '用户19' },
    { username: 'user20', name: '用户20' },
  ]

  // 生成角色名称列表
  const roleNames = ['超级管理员', '管理员', '普通用户', '游客']

  return userNames.map((user, index) => ({
    id: index + 1,
    username: user.username,
    password: '123456', // 默认密码
    name: user.name,
    phone: `1380013800${index < 10 ? `0${index}` : index}`,
    roleName: roleNames[Math.floor(Math.random() * roleNames.length)],
    createTime: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
    updateTime: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
  }))
}

// 创建用户列表
const userList = createUserList()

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
      // 生成随机角色
      const roleNames = ['超级管理员', '管理员', '普通用户', '游客']
      const randomRole = roleNames[Math.floor(Math.random() * roleNames.length)]
      // 创建新用户
      const newUser = {
        id: newId,
        username: body.username,
        password: body.password,
        name: body.name,
        phone: randomPhone,
        roleName: randomRole,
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
