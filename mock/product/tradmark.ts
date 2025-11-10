/* eslint-disable @typescript-eslint/no-explicit-any */

// 生成品牌数据函数
function createTrademarkList() {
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
    // 生成随机的创建和更新时间，确保更新时间不早于创建时间
    const createDate = new Date()
    createDate.setDate(createDate.getDate() - Math.floor(Math.random() * 365)) // 随机创建时间，一年内
    const updateDate = new Date(createDate)
    updateDate.setDate(updateDate.getDate() + Math.floor(Math.random() * 30)) // 随机更新时间，创建后30天内

    // 格式化时间为 YYYY-MM-DD HH:mm:ss
    const formatDateTime = (date: Date) => {
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hours = String(date.getHours()).padStart(2, '0')
      const minutes = String(date.getMinutes()).padStart(2, '0')
      const seconds = String(date.getSeconds()).padStart(2, '0')
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
    }

    return {
      id: index + 1,
      name: name,
      logoUrl: `https://picsum.photos/seed/brand${index + 1}/200/200`,
      createTime: formatDateTime(createDate),
      updateTime: formatDateTime(updateDate),
    }
  })
}

// 创建品牌列表
const trademarkList = createTrademarkList()

export default [
  // 获取品牌列表接口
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

      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: {
          message: '获取品牌列表成功',
          records: paginatedData,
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
      const now = new Date()
      const newBrand = {
        id: trademarkList.length + 1,
        name,
        logoUrl,
        createTime: now.toISOString(),
        updateTime: now.toISOString(),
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
        ...trademarkList[brandIndex],
        name,
        logoUrl,
        updateTime: new Date().toISOString(),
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
]
