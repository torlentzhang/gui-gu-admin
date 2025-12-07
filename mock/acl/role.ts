import { userList } from './userList'

export function createRoleList() {
  const roleNames = ['超级管理员', '管理员', 'vip用户', '普通用户']
  return roleNames
}
export function createRoleListWithId() {
  const roleNames = createRoleList()
  return roleNames.map((roleName, index) => ({
    id: index + 1,
    roleName,
  }))
}
// 创建角色列表数据
const roleList = createRoleListWithId()
// 导出mock接口配置
export default [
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
    response: (config) => {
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
]
