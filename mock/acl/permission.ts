import { MockMethod } from 'vite-plugin-mock'
// 生成时间字符串的辅助函数
const generateTime = () => new Date().toISOString()

// 权限管理 mock 数据
const permissionMockData: MockMethod[] = [
  {
    url: '/api/acl/permission/list/:roleId',
    method: 'get',
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    response: (config: any) => {
      // 从URL中提取角色ID
      const roleId = parseInt(config.url.split('/').pop() || '1', 10)
      // 定义角色权限策略
      const rolePermissions = {
        // 超级管理员 - 所有权限
        1: {
          权限管理: true,
          角色管理: true,
          用户管理: true,
          权限列表: true,
          商品管理: true,
          SPU管理: true,
          SKU管理: true,
          品牌管理: true,
          属性管理: true,
          // 操作权限
          分配权限: true,
          添加角色: true,
          修改角色: true,
          删除角色: true,
          添加用户: true,
          修改用户: true,
          删除用户: true,
          分配角色: true,
          添加权限: true,
          修改权限: true,
          删除权限: true,
          添加SPU: true,
          修改SPU: true,
          删除SPU: true,
          SPU详情: true,
          添加SKU: true,
          修改SKU: true,
          删除SKU: true,
          添加品牌: true,
          修改品牌: true,
          删除品牌: true,
          添加属性: true,
          修改属性: true,
          删除属性: true,
        },
        // 管理员 - 大部分权限
        2: {
          权限管理: true,
          角色管理: true,
          用户管理: true,
          权限列表: false, // 没有权限管理权限
          商品管理: true,
          SPU管理: true,
          SKU管理: true,
          品牌管理: true,
          属性管理: true,
          // 操作权限
          分配权限: true,
          添加角色: true,
          修改角色: true,
          删除角色: true,
          添加用户: true,
          修改用户: true,
          删除用户: true,
          分配角色: true,
          添加权限: false,
          修改权限: false,
          删除权限: false,
          添加SPU: true,
          修改SPU: true,
          删除SPU: true,
          SPU详情: true,
          添加SKU: true,
          修改SKU: true,
          删除SKU: true,
          添加品牌: true,
          修改品牌: true,
          删除品牌: true,
          添加属性: true,
          修改属性: true,
          删除属性: true,
        },
        // VIP用户 - 商品管理相关权限
        3: {
          权限管理: false,
          角色管理: false,
          用户管理: false,
          权限列表: false,
          商品管理: true,
          SPU管理: true,
          SKU管理: true,
          品牌管理: false,
          属性管理: false,
          // 操作权限
          分配权限: false,
          添加角色: false,
          修改角色: false,
          删除角色: false,
          添加用户: false,
          修改用户: false,
          删除用户: false,
          分配角色: false,
          添加权限: false,
          修改权限: false,
          删除权限: false,
          添加SPU: true,
          修改SPU: true,
          删除SPU: false,
          SPU详情: true,
          添加SKU: true,
          修改SKU: true,
          删除SKU: false,
          添加品牌: false,
          修改品牌: false,
          删除品牌: false,
          添加属性: false,
          修改属性: false,
          删除属性: false,
        },
        // 普通用户 - 最基本权限
        4: {
          权限管理: false,
          角色管理: false,
          用户管理: false,
          权限列表: false,
          商品管理: true,
          SPU管理: true,
          SKU管理: true,
          品牌管理: false,
          属性管理: false,
          // 操作权限
          分配权限: false,
          添加角色: false,
          修改角色: false,
          删除角色: false,
          添加用户: false,
          修改用户: false,
          删除用户: false,
          分配角色: false,
          添加权限: false,
          修改权限: false,
          删除权限: false,
          添加SPU: false,
          修改SPU: false,
          删除SPU: false,
          SPU详情: true,
          添加SKU: false,
          修改SKU: false,
          删除SKU: false,
          添加品牌: false,
          修改品牌: false,
          删除品牌: false,
          添加属性: false,
          修改属性: false,
          删除属性: false,
        },
      }

      // 获取当前角色的权限配置
      const currentPermissions = rolePermissions[roleId] || rolePermissions[1]
      // 递归设置权限并应用继承逻辑
      const setPermissions = (permission) => {
        // 克隆权限对象
        const updatedPermission = { ...permission }
        // 如果有权限，则检查子权限
        if (updatedPermission.children) {
          // 递归设置子权限
          updatedPermission.children = updatedPermission.children.map(setPermissions)
          // 父级权限的select值：只要有一个子权限为true，则父级为true
          updatedPermission.select = updatedPermission.children.some((child) => child.select)
        } else {
          // 没有子权限，直接使用角色配置的权限
          updatedPermission.select = currentPermissions[updatedPermission.name] || false
        }
        return updatedPermission
      }

      // 基础权限数据结构
      // 创建一个包含所有一级权限的数组
      const allPermissions = [
        {
          id: 1,
          pid: 0,
          name: '权限管理',
          createTime: generateTime(),
          updateTime: generateTime(),
          type: 2,
          level: 1,
          children: [
            // 角色管理二级菜单
            {
              id: 2,
              pid: 1,
              name: '角色管理',
              createTime: generateTime(),
              updateTime: generateTime(),
              type: 2,
              level: 2,
              children: [
                {
                  id: 3,
                  pid: 2,
                  name: '分配权限',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 4,
                  pid: 2,
                  name: '添加角色',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 5,
                  pid: 2,
                  name: '修改角色',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 6,
                  pid: 2,
                  name: '删除角色',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
              ],
            },
            // 用户管理二级菜单
            {
              id: 7,
              pid: 1,
              name: '用户管理',
              createTime: generateTime(),
              updateTime: generateTime(),
              type: 2,
              level: 2,
              children: [
                {
                  id: 8,
                  pid: 7,
                  name: '添加用户',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 9,
                  pid: 7,
                  name: '修改用户',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 10,
                  pid: 7,
                  name: '删除用户',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 11,
                  pid: 7,
                  name: '分配角色',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
              ],
            },
            // 权限列表二级菜单
            {
              id: 12,
              pid: 1,
              name: '权限列表',
              createTime: generateTime(),
              updateTime: generateTime(),
              type: 2,
              level: 2,
              children: [
                {
                  id: 13,
                  pid: 12,
                  name: '添加权限',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 14,
                  pid: 12,
                  name: '修改权限',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 15,
                  pid: 12,
                  name: '删除权限',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
              ],
            },
          ],
        },
        // 商品管理一级菜单
        {
          id: 16,
          pid: 0,
          name: '商品管理',
          createTime: generateTime(),
          updateTime: generateTime(),
          type: 2,
          level: 1,
          children: [
            // SPU管理二级菜单
            {
              id: 17,
              pid: 16,
              name: 'SPU管理',
              createTime: generateTime(),
              updateTime: generateTime(),
              type: 2,
              level: 2,
              children: [
                {
                  id: 18,
                  pid: 17,
                  name: '添加SPU',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 19,
                  pid: 17,
                  name: '修改SPU',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 20,
                  pid: 17,
                  name: '删除SPU',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 21,
                  pid: 17,
                  name: 'SPU详情',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
              ],
            },
            // SKU管理二级菜单
            {
              id: 22,
              pid: 16,
              name: 'SKU管理',
              createTime: generateTime(),
              updateTime: generateTime(),
              type: 2,
              level: 2,
              children: [
                {
                  id: 23,
                  pid: 22,
                  name: '添加SKU',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 24,
                  pid: 22,
                  name: '修改SKU',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 25,
                  pid: 22,
                  name: '删除SKU',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
              ],
            },
            // 品牌管理二级菜单
            {
              id: 26,
              pid: 16,
              name: '品牌管理',
              createTime: generateTime(),
              updateTime: generateTime(),
              type: 2,
              level: 2,
              children: [
                {
                  id: 27,
                  pid: 26,
                  name: '添加品牌',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 28,
                  pid: 26,
                  name: '修改品牌',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 29,
                  pid: 26,
                  name: '删除品牌',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
              ],
            },
            // 属性管理二级菜单
            {
              id: 30,
              pid: 16,
              name: '属性管理',
              createTime: generateTime(),
              updateTime: generateTime(),
              type: 2,
              level: 2,
              children: [
                {
                  id: 31,
                  pid: 30,
                  name: '添加属性',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 32,
                  pid: 30,
                  name: '修改属性',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
                {
                  id: 33,
                  pid: 30,
                  name: '删除属性',
                  createTime: generateTime(),
                  updateTime: generateTime(),
                  type: 1,
                  level: 3,
                },
              ],
            },
          ],
        },
      ]

      // 应用权限设置到每个一级权限
      const permissionData = allPermissions.map(setPermissions)

      return {
        code: 200,
        data: permissionData,
        message: 'success',
      }
    },
  },
]

export default permissionMockData
