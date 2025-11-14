/* eslint-disable @typescript-eslint/no-explicit-any */

// 生成品牌数据函数
export function createTrademarkList() {
  const brandNames = [
    '小米',
    '华为',
    '苹果',
    '三星',
    'OPPO',
    'vivo',
    '魅族',
    '联想',
    '华硕',
    '戴尔',
    '惠普',
    '微软',
    '索尼',
    '宏碁',
    '东芝',
    'LG',
    '格力',
    '美的',
    '海尔',
    '海信',
    'TCL',
    '创维',
    '长虹',
    '康佳',
    '夏普',
    '松下',
    '飞利浦',
    '西门子',
    '博世',
    '方太',
    '老板',
    '华帝',
    '苏泊尔',
    '九阳',
    '格力',
    '美的',
    '海尔',
    '海信',
    'TCL',
    '创维',
  ]

  return brandNames.slice(0, 35).map((name, index) => {
    return {
      id: index + 1,
      name: name,
      logoUrl: `https://picsum.photos/seed/brand${index + 1}/200/200`,
    }
  })
}

// 创建品牌列表
const trademarkList = createTrademarkList()

export default [
  // 获取品牌列表接口（分页）
  {
    url: '/api/product/trademark/getList',
    method: 'get',
    response: ({ query }: { query: Record<string, string> }) => {
      const currentPage = +(query.currentPage || '1')
      const pageSize = +(query.pageSize || '5')
      // 计算分页数据
      const startIndex = (currentPage - 1) * pageSize
      const endIndex = startIndex + pageSize
      const paginatedData = trademarkList.slice(startIndex, endIndex)
      // 确保返回的数据符合Trademark类型定义（移除时间字段）
      const formattedRecords = paginatedData.map(({ id, name, logoUrl }) => ({ id, name, logoUrl }))
      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: {
          message: '获取品牌列表成功',
          records: formattedRecords,
          total: trademarkList.length,
          currentPage: currentPage,
          pageSize: pageSize,
        },
        message: 'success',
      }
    },
  },
  // 添加品牌接口
  {
    url: '/api/product/trademark/add',
    method: 'post',
    response: ({ body }: { body: { name: string; logoUrl: string } }) => {
      const { name, logoUrl } = body
      // 检查品牌名是否已存在
      const existingBrand = trademarkList.find((item) => item.name === name)
      if (existingBrand) {
        return {
          code: 400,
          data: null,
          message: '品牌名称已存在',
        }
      }
      // 创建新品牌
      const newBrand = {
        id: trademarkList.length + 1,
        name,
        logoUrl,
      }
      // 添加到列表
      trademarkList.push(newBrand)
      return {
        code: 200,
        data: newBrand,
        message: 'success',
      }
    },
  },
  // 修改品牌接口
  {
    url: '/api/product/trademark/update',
    method: 'post',
    response: ({ body }: { body: { id: number; name: string; logoUrl: string } }) => {
      const { id, name, logoUrl } = body
      // 查找要修改的品牌
      const brandIndex = trademarkList.findIndex((item) => item.id === id)
      if (brandIndex === -1) {
        return {
          code: 404,
          data: null,
          message: '品牌不存在',
        }
      }
      // 检查品牌名是否与其他品牌重复
      const existingBrand = trademarkList.find((item) => item.name === name && item.id !== id)
      if (existingBrand) {
        return {
          code: 400,
          data: null,
          message: '品牌名称已存在',
        }
      }
      // 更新品牌信息
      const updatedBrand = {
        id: trademarkList[brandIndex].id,
        name,
        logoUrl,
      }
      trademarkList[brandIndex] = updatedBrand
      return {
        code: 200,
        data: updatedBrand,
        message: 'success',
      }
    },
  },
  // 删除品牌接口
  {
    url: '/api/product/trademark/delete',
    method: 'delete',
    response: ({ query }: { query: Record<string, string> }) => {
      const id = Number(query.id)
      // 验证ID参数
      if (isNaN(id) || id <= 0) {
        return {
          code: 400,
          data: null,
          message: '无效的品牌ID',
        }
      }
      // 查找要删除的品牌
      const brandIndex = trademarkList.findIndex((item) => item.id === id)
      if (brandIndex === -1) {
        return {
          code: 404,
          data: null,
          message: '品牌不存在',
        }
      }
      // 从列表中删除品牌
      trademarkList.splice(brandIndex, 1)
      return {
        code: 200,
        data: null,
        message: '删除品牌成功',
      }
    },
  },
  // 获取全部品牌列表接口
  {
    url: '/api/product/trademark/getAllList',
    method: 'get',
    response: () => {
      // 确保返回的数据符合Trademark类型定义（移除时间字段）
      const formattedRecords = trademarkList.map(({ id, name, logoUrl }) => ({ id, name, logoUrl }))
      return {
        code: 200,
        data: {
          message: '获取全部品牌列表成功',
          records: formattedRecords,
          total: trademarkList.length,
        },
        message: 'success',
      }
    },
  },
]
