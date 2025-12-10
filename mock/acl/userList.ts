/* eslint-disable @typescript-eslint/no-explicit-any */
// 创建角色列表数据
export const roleNames = ['超级管理员', '管理员', 'vip用户', '普通用户']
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
  ]
  const userList = userNames.map((user, index) => {
    // 为每个用户默认分配第一个角色（超级管理员）
    const userRoles: string[] = [roleNames[0]]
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
  return userList
}
const userList = createUserList()
const roleList = roleNames.map((roleName, index) => ({
  id: index + 1,
  roleName,
}))

export default [
  // 获取用户列表接口（分页）
  {
    url: '/api/acl/user/list',
    method: 'get',
    response: ({ query }: { query: Record<string, string> }) => {
      const pageNum = +(query.pageNum || '1')
      const pageSize = +(query.pageSize || '5')
      const userName = query.userName || ''
      // 过滤用户列表
      let filteredUsers = userList
      if (userName.trim()) {
        filteredUsers = userList.filter((user) =>
          user.username.toLowerCase().includes(userName.toLowerCase()),
        )
      }
      // 计算分页数据
      const startIndex = (pageNum - 1) * pageSize
      const endIndex = startIndex + pageSize
      const paginatedData = filteredUsers.slice(startIndex, endIndex)
      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: {
          records: paginatedData,
          total: filteredUsers.length,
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
  // 获取角色列表接口
  {
    url: '/api/acl/role/list',
    method: 'get',
    response: () => {
      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: roleList,
        message: 'success',
      }
    },
  },
  // 根据用户id获取角色接口
  {
    url: '/api/acl/role/data/:id',
    method: 'get',
    response: (config: any) => {
      // 从请求URL中获取用户id参数
      const userId = parseInt(config.url.split('/').pop() || '0')
      // 在用户列表中查找对应的用户
      const user = userList.find((item) => item.id === userId)

      if (!user) {
        // 如果用户不存在，返回错误信息
        return {
          code: 404,
          data: null,
          message: '用户不存在',
        }
      }
      // 根据用户的roleNames数组在角色列表中查找对应的角色数组
      const roles = user.roleNames.map((roleName) => {
        return (
          roleList.find((item) => item.roleName === roleName) || {
            id: roleList.length + 1 + roleList.filter((item) => item.id > roleList.length).length, // 为未找到的角色分配新ID
            roleName: roleName,
          }
        )
      })
      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: roles,
        message: 'success',
      }
    },
  },
  // 给用户添加角色接口
  {
    url: '/api/acl/role/add/:userId',
    method: 'post',
    response: (config: any) => {
      // 从请求URL中获取用户id参数
      const userId = parseInt(config.url.split('/').pop() || '0')
      // 获取请求体中的角色id列表
      const { rolesId } = config.body
      // 在用户列表中查找对应的用户
      const userIndex = userList.findIndex((item) => item.id === userId)
      if (userIndex === -1) {
        // 如果用户不存在，返回错误信息
        return {
          code: 404,
          data: null,
          message: '用户不存在',
        }
      }
      // 根据角色id列表获取对应的角色名称
      const newRoleNames = rolesId
        .map((roleId: number) => {
          const role = roleList.find((item) => item.id === roleId)
          return role ? role.roleName : ''
        })
        .filter((roleName: string) => roleName !== '') // 过滤掉无效的角色名称
      // 更新用户的角色名称列表
      userList[userIndex].roleNames = newRoleNames
      userList[userIndex].updateTime = new Date().toISOString()
      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: userList[userIndex],
        message: 'success',
      }
    },
  },
  // 删除用户接口
  {
    url: '/api/acl/user/delete/(\\d+)',
    method: 'delete',
    response: (config: any) => {
      // 从请求URL中获取用户id参数
      const userId = parseInt(config.url.split('/').pop() || '0')
      // 在用户列表中查找对应的用户
      const userIndex = userList.findIndex((item) => item.id === userId)
      if (userIndex === -1) {
        // 如果用户不存在，返回错误信息
        return {
          code: 404,
          data: null,
          message: '用户不存在',
        }
      }
      // 从用户列表中删除用户
      userList.splice(userIndex, 1)
      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: null,
        message: 'success',
      }
    },
  },
  // 批量删除用户接口
  {
    url: '/api/acl/user/delete/batch',
    method: 'delete',
    response: (config: any) => {
      // 获取请求体中的用户id列表
      const { userIdList } = config.body
      if (!Array.isArray(userIdList) || userIdList.length === 0) {
        // 如果没有提供有效的id列表，返回错误信息
        return {
          code: 400,
          data: null,
          message: '无效的用户id列表',
        }
      }
      // 过滤用户列表，保留不在删除列表中的用户
      const remainingUsers = userList.filter((user) => !userIdList.includes(user.id))
      // 更新用户列表
      userList.length = 0
      userList.push(...remainingUsers)
      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: null,
        message: 'success',
      }
    },
  },
]
