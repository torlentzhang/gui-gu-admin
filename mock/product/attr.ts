/* eslint-disable @typescript-eslint/no-explicit-any */
// 产品属性相关的Mock模拟数据
import { MockMethod } from 'vite-plugin-mock'

// 一级分类模拟数据
const category1List = [
  { id: 1, name: '手机数码' },
  { id: 2, name: '电脑办公' },
  { id: 3, name: '家用电器' },
  { id: 4, name: '服装鞋帽' },
  { id: 5, name: '食品生鲜' },
]

// 二级分类模拟数据 - 根据类型定义，Category2继承自Category1并添加category2Id
const category2List = [
  // 手机数码下的二级分类
  { id: 101, name: '手机', category2Id: 101 },
  { id: 102, name: '耳机音箱', category2Id: 102 },
  { id: 103, name: '智能手表', category2Id: 103 },

  // 电脑办公下的二级分类
  { id: 201, name: '笔记本电脑', category2Id: 201 },
  { id: 202, name: '台式机', category2Id: 202 },
  { id: 203, name: '办公设备', category2Id: 203 },

  // 家用电器下的二级分类
  { id: 301, name: '冰箱', category2Id: 301 },
  { id: 302, name: '空调', category2Id: 302 },
  { id: 303, name: '洗衣机', category2Id: 303 },

  // 边界条件测试：只有一个二级分类的情况
  { id: 401, name: '男装', category2Id: 401 },

  // 边界条件测试：空分类的情况（分类ID为5的一级分类没有二级分类）
]

// 三级分类模拟数据 - 根据类型定义，Category3继承自Category2并添加category3Id
const category3List = [
  // 手机下的三级分类
  { id: 10101, name: '智能手机', category2Id: 10101, category3Id: 10101 },
  { id: 10102, name: '功能机', category2Id: 10102, category3Id: 10102 },
  { id: 10103, name: '老年机', category2Id: 10103, category3Id: 10103 },

  // 笔记本电脑下的三级分类
  { id: 20101, name: '轻薄本', category2Id: 20101, category3Id: 20101 },
  { id: 20102, name: '游戏本', category2Id: 20102, category3Id: 20102 },
  { id: 20103, name: '商务本', category2Id: 20103, category3Id: 20103 },

  // 冰箱下的三级分类
  { id: 30101, name: '对开门冰箱', category2Id: 30101, category3Id: 30101 },
  { id: 30102, name: '双门冰箱', category2Id: 30102, category3Id: 30102 },

  // 男装下的三级分类（边界条件测试：只有一个三级分类）
  { id: 40101, name: 'T恤', category2Id: 40101, category3Id: 40101 },

  // 其他二级分类没有三级分类（边界条件测试）
]

const mock: MockMethod[] = [
  {
    url: '/api/product/attr/category1',
    method: 'get',
    response: (): any => {
      // 模拟正常返回情况
      return {
        code: 200,
        data: category1List,
        message: '获取一级分类列表成功',
      }
    },
  },
  {
    url: '/api/product/attr/category2(\\d+)',
    method: 'get',
    response: (request: any): any => {
      // 从URL中提取category1Id参数
      const match = request.url?.match(/\/api\/product\/attr\/category2(\d+)/)
      const category1Id = match ? Number(match[1]) : 0

      // 验证参数
      if (!category1Id || isNaN(category1Id)) {
        return {
          code: 400,
          data: null,
          message: '参数错误：一级分类ID必须是有效的数字',
        }
      }

      // 检查该一级分类是否存在
      const category1Exists = category1List.some((item) => item.id === category1Id)
      if (!category1Exists) {
        return {
          code: 404,
          data: null,
          message: `一级分类ID为${category1Id}不存在`,
        }
      }

      // 根据类型定义，Category2没有category1Id字段，但我们根据一级分类ID逻辑分组
      // 这里按一定规则返回对应一级分类下的二级分类
      let filteredCategory2: typeof category2List = []

      // 简单的分组逻辑：根据category2Id的范围来判断属于哪个一级分类
      if (category1Id === 1) {
        filteredCategory2 = category2List.filter((item) => item.id >= 101 && item.id <= 199)
      } else if (category1Id === 2) {
        filteredCategory2 = category2List.filter((item) => item.id >= 201 && item.id <= 299)
      } else if (category1Id === 3) {
        filteredCategory2 = category2List.filter((item) => item.id >= 301 && item.id <= 399)
      } else if (category1Id === 4) {
        filteredCategory2 = category2List.filter((item) => item.id >= 401 && item.id <= 499)
      }

      // 模拟正常返回情况
      if (filteredCategory2.length > 0) {
        return {
          code: 200,
          data: filteredCategory2,
          message: `获取一级分类ID为${category1Id}的二级分类列表成功`,
        }
      } else {
        // 模拟空数据返回情况
        return {
          code: 200,
          data: [],
          message: `一级分类ID为${category1Id}的二级分类列表为空`,
        }
      }
    },
  },
  {
    url: '/api/product/attr/category3(\\d+)',
    method: 'get',
    response: (request: any): any => {
      // 从URL中提取category2Id参数
      const match = request.url?.match(/\/api\/product\/attr\/category3(\d+)/)
      const category2Id = match ? Number(match[1]) : 0

      // 验证参数
      if (!category2Id || isNaN(category2Id)) {
        return {
          code: 400,
          data: null,
          message: '参数错误：二级分类ID必须是有效的数字',
        }
      }

      // 检查该二级分类是否存在
      const category2Exists = category2List.some((item) => item.id === category2Id)
      if (!category2Exists) {
        return {
          code: 404,
          data: null,
          message: `二级分类ID为${category2Id}不存在`,
        }
      }

      // 根据更新后的Category3结构查找对应的三级分类
      // 使用category2Id的范围来判断属于哪个二级分类
      let filteredCategory3: typeof category3List = []

      if (category2Id === 101) {
        filteredCategory3 = category3List.filter((item) => item.id >= 10101 && item.id <= 10199)
      } else if (category2Id === 201) {
        filteredCategory3 = category3List.filter((item) => item.id >= 20101 && item.id <= 20199)
      } else if (category2Id === 301) {
        filteredCategory3 = category3List.filter((item) => item.id >= 30101 && item.id <= 30199)
      } else if (category2Id === 401) {
        filteredCategory3 = category3List.filter((item) => item.id >= 40101 && item.id <= 40199)
      }

      // 模拟正常返回情况
      if (filteredCategory3.length > 0) {
        return {
          code: 200,
          data: filteredCategory3,
          message: `获取二级分类ID为${category2Id}的三级分类列表成功`,
        }
      } else {
        // 模拟空数据返回情况
        return {
          code: 200,
          data: [],
          message: `二级分类ID为${category2Id}的三级分类列表为空`,
        }
      }
    },
  },
]

export default mock
