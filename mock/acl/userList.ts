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
          message: '获取用户列表成功',
          records: paginatedData,
          total: userList.length,
          pageNum: pageNum,
          pageSize: pageSize,
        },
        message: 'success',
      }
    },
  },
]
