export const roleNames = ['超级管理员', '管理员', 'vip用户', '普通用户']
// 创建角色列表数据
export const roleList = roleNames.map((roleName, index) => {
  // 创建一个基础时间（当前时间前7天）
  const baseTime = new Date()
  baseTime.setDate(baseTime.getDate() - 7)
  // 为每个角色生成不同的创建时间（基于基础时间）
  const createTime = new Date(baseTime)
  createTime.setDate(baseTime.getDate() + index)
  createTime.setHours(
    Math.floor(Math.random() * 24),
    Math.floor(Math.random() * 60),
    Math.floor(Math.random() * 60),
  )
  return {
    id: index + 1,
    roleName: roleName,
    createTime: createTime.toISOString().replace('T', ' ').substring(0, 19),
    updateTime: createTime.toISOString().replace('T', ' ').substring(0, 19),
  }
})

export default [
  // 获取角色列表（全部）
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
  // 添加角色
  {
    url: '/api/acl/role/add',
    method: 'post',
    response: ({ body }: { body: { roleName: string } }) => {
      // 生成新角色ID（最大ID+1）
      const maxId = Math.max(...roleList.map((role) => role.id), 0)
      const newId = maxId + 1
      // 获取当前时间
      const currentTime = new Date().toISOString().replace('T', ' ').substring(0, 19)
      // 创建新角色对象
      const newRole = {
        id: newId,
        roleName: body.roleName,
        createTime: currentTime,
        updateTime: currentTime,
      }
      // 添加到角色列表
      roleList.push(newRole)
      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: newRole,
        message: 'success',
      }
    },
  },
  // 获取角色列表（分页）
  {
    url: '/api/acl/role/listByPage',
    method: 'get',
    response: ({ query }: { query: Record<string, string> }) => {
      const pageNum = +(query.pageNum || '1')
      const pageSize = +(query.pageSize || '5')
      const roleName = query.roleName || ''
      // 过滤角色列表
      let filteredRoles = roleList
      if (roleName.trim()) {
        filteredRoles = roleList.filter((role) =>
          role.roleName.toLowerCase().includes(roleName.toLowerCase()),
        )
      }
      // 计算分页数据
      const startIndex = (pageNum - 1) * pageSize
      const endIndex = startIndex + pageSize
      const paginatedData = filteredRoles.slice(startIndex, endIndex)
      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: {
          records: paginatedData,
          total: filteredRoles.length,
          pageNum: pageNum,
          pageSize: pageSize,
        },
        message: 'success',
      }
    },
  },
  // 更新角色
  {
    url: '/api/acl/role/update',
    method: 'put',
    response: ({ body }: { body: { id: number; roleName: string } }) => {
      // 从请求体中获取角色ID
      const roleId = body.id
      if (!roleId || isNaN(roleId)) {
        return {
          code: 400,
          data: null,
          message: '无效的角色ID',
        }
      }
      // 查找角色
      const roleIndex = roleList.findIndex((role) => role.id === roleId)
      if (roleIndex === -1) {
        return {
          code: 404,
          data: null,
          message: '角色不存在',
        }
      }
      // 获取当前时间
      const currentTime = new Date().toISOString().replace('T', ' ').substring(0, 19)
      // 更新角色
      const updatedRole = {
        ...roleList[roleIndex],
        roleName: body.roleName,
        updateTime: currentTime,
      }
      roleList[roleIndex] = updatedRole
      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: updatedRole,
        message: 'success',
      }
    },
  },
  // 删除角色
  {
    url: '/api/acl/role/delete/:id',
    method: 'delete',
    response: ({ url }: { url: string }) => {
      // 从URL中提取角色ID
      const id = parseInt(url.split('/').pop() || '0', 10)
      if (!id || isNaN(id)) {
        return {
          code: 400,
          data: null,
          message: '无效的角色ID',
        }
      }
      // 查找角色索引
      const roleIndex = roleList.findIndex((role) => role.id === id)
      if (roleIndex === -1) {
        return {
          code: 404,
          data: null,
          message: '角色不存在',
        }
      }
      // 从角色列表中删除角色
      roleList.splice(roleIndex, 1)
      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: null,
        message: 'success',
      }
    },
  },
]
