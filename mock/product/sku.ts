/* eslint-disable @typescript-eslint/no-explicit-any */
import { MockMethod } from 'vite-plugin-mock'

// 定义SKU模拟数据列表
const mockSkuList: any = [
  {
    id: 1,
    category3Id: 1,
    spuId: 1,
    tmId: 1,
    skuName: 'iPhone 15 Pro 256GB 原色钛金属',
    price: 9999,
    weight: 187,
    description: 'Apple最新旗舰手机，搭载A17 Pro芯片',
    skuImgUrl: 'https://picsum.photos/seed/sku1/300/300',
    skuSaleStatus: 1, // 1: 上架, 2: 下架
    skuAttrList: ['手机', 'Apple'],
    skuSaleAttrList: ['暗夜紫', '曜金黑', '星耀白', '碧海青', '樱花粉'],
  },
  {
    id: 2,
    category3Id: 1,
    spuId: 1,
    tmId: 1,
    skuName: 'iPhone 15 Pro 512GB 原色钛金属',
    price: 11999,
    weight: 187,
    description: 'Apple最新旗舰手机，搭载A17 Pro芯片',
    skuImgUrl: 'https://picsum.photos/seed/sku2/300/300',
    skuSaleStatus: 2, // 1: 上架, 2: 下架
    skuAttrList: ['手机', 'Apple'],
    skuSaleAttrList: ['128GB', '256GB', '512GB'],
  },
]

// 生成SKU图片URL
const generateSkuImageUrl = (skuId: number) => {
  return `https://picsum.photos/seed/sku${skuId}/300/300`
}

// 生成唯一的SKU ID
const generateSkuId = (): number => {
  if (mockSkuList.length === 0) return 1
  return Math.max(...mockSkuList.map((sku) => Number(sku.id))) + 1
}

// 随机生成SKU数据的辅助函数
const generateRandomSkuData = (spuId: number, count: number) => {
  const randomNames = ['标准版', '高配版', '尊享版']
  const randomColors = ['黑色', '白色', '银色', '蓝色', '紫色']
  const randomStorages = ['128GB', '256GB', '512GB', '1TB']
  const generatedSkus = []

  for (let i = 0; i < count; i++) {
    const randomName = randomNames[i % randomNames.length]
    const randomColor = randomColors[Math.floor(Math.random() * randomColors.length)]
    const randomStorage = randomStorages[Math.floor(Math.random() * randomStorages.length)]
    const randomPrice = Math.floor(5000 + Math.random() * 15000)
    const randomWeight = Math.floor(150 + Math.random() * 100)

    const newSkuId = generateSkuId()
    const newSku = {
      id: newSkuId,
      category3Id: Math.floor(1 + Math.random() * 10),
      spuId: spuId,
      tmId: Math.floor(1 + Math.random() * 5),
      skuName: `${randomName} ${randomColor} ${randomStorage}`,
      price: randomPrice,
      weight: randomWeight,
      description: `随机生成的${randomName}产品描述`,
      skuImgUrl: `https://picsum.photos/seed/sku${newSkuId}/300/300`,
      skuSaleStatus: Math.random() > 0.5 ? 1 : 2, // 随机设置上架或下架状态
    }
    generatedSkus.push(newSku)
  }
  return generatedSkus
}

// SPU相关的Mock接口
const mock: MockMethod[] = [
  // 新增SKU数据API
  {
    url: '/api/product/sku/add',
    method: 'post',
    response: (request: any): any => {
      const skuData = request.body
      // 验证必填字段
      const requiredFields = [
        'category3Id',
        'spuId',
        'tmId',
        'skuName',
        'price',
        'weight',
        'description',
        'skuImgUrl',
      ]
      const missingFields = requiredFields.filter((field) => !skuData[field])
      if (missingFields.length > 0) {
        return {
          code: 400,
          data: null,
          message: `参数错误：缺少必填字段 ${missingFields.join(', ')}`,
        }
      }
      const newSkuId = generateSkuId()
      // 转换数据类型并创建新的SKU对象
      const newSku: any = {
        ...skuData,
        id: newSkuId,
        category3Id: Number(skuData.category3Id),
        spuId: Number(skuData.spuId),
        tmId: Number(skuData.tmId),
        price: Number(skuData.price),
        weight: Number(skuData.weight),
        skuImgUrl: skuData.skuImgUrl || generateSkuImageUrl(newSkuId),
        skuSaleStatus: skuData.skuSaleStatus || 1, // 默认上架状态
      }
      // 添加到模拟数据中
      mockSkuList.unshift(newSku)
      // 返回符合RestfulRes格式的响应
      return {
        code: 200,
        data: newSku,
        message: '新增SKU成功',
      }
    },
  },

  // 查询SKU列表API
  {
    url: '/api/product/sku/list(\\d+)',
    method: 'get',
    response: (request: any): any => {
      // 从URL中提取spuId
      const spuIdMatch = request.url.match(/list(\d+)/)
      if (!spuIdMatch) {
        return {
          code: 400,
          data: null,
          message: '参数错误：无效的URL格式',
        }
      }
      const spuId = Number(spuIdMatch[1])
      // 过滤出该SPU对应的SKU列表
      let skuList = mockSkuList.filter((sku) => Number(sku.spuId) === spuId)

      // 如果SKU列表为空，随机生成三条数据
      if (skuList.length === 0) {
        const generatedSkus = generateRandomSkuData(spuId, 3)
        // 将生成的数据添加到mockSkuList中
        mockSkuList.push(...generatedSkus)
        skuList = generatedSkus
      }

      // 返回符合RestfulRes格式的响应
      return {
        code: 200,
        data: skuList,
        message: `查询成功，共找到${skuList.length}个SKU`,
      }
    },
  },

  // 分页查询SKU列表API
  {
    url: '/api/product/sku/listByPage',
    method: 'get',
    response: (request: any): any => {
      if (mockSkuList.length < 100) {
        // 生成更多SKU数据以实现分页效果
        // 为不同的spuId生成SKU数据，增加数据多样性
        const additionalSkus = [
          ...generateRandomSkuData(1, 5), // 为spuId=1生成5个SKU
          ...generateRandomSkuData(2, 8), // 为spuId=2生成8个SKU
          ...generateRandomSkuData(3, 10), // 为spuId=3生成10个SKU
          ...generateRandomSkuData(4, 7), // 为spuId=4生成7个SKU
        ]

        // 将生成的额外数据添加到mockSkuList中
        mockSkuList.push(...additionalSkus)
      }
      // 获取查询参数
      const query = request.query || {}
      const pageNum = query.pageNum ? Number(query.pageNum) : 1
      const pageSize = query.pageSize ? Number(query.pageSize) : 10

      // 验证分页参数
      if (pageNum < 1 || pageSize < 1 || pageSize > 100) {
        return {
          code: 400,
          data: null,
          message: '参数错误：页码必须大于0，每页条数必须在1-100之间',
        }
      }

      // 获取总数据量
      const total = mockSkuList.length

      // 计算分页数据
      const startIndex = (pageNum - 1) * pageSize
      const endIndex = startIndex + pageSize
      const paginatedData = mockSkuList.slice(startIndex, endIndex)

      // 计算总页数
      const pages = Math.ceil(total / pageSize)

      // 返回符合RestfulRes<queryByPageRes<SkuData[]>>格式的响应
      return {
        code: 200,
        data: {
          records: paginatedData, // 当前页数据列表
          total: total, // 总记录数
          pageNum: pageNum, // 当前页码
          pageSize: pageSize, // 每页记录数
          pages: pages, // 总页数
        },
        message: `分页查询成功，共${total}条记录`,
      }
    },
  },
  // SKU上架API
  {
    url: '/api/product/sku/onSale(\\d+)',
    method: 'put',
    response: (request: any): any => {
      // 从URL中提取skuId
      const skuIdMatch = request.url.match(/onSale(\d+)/)
      if (!skuIdMatch) {
        return {
          code: 400,
          data: null,
          message: '参数错误：无效的URL格式',
        }
      }
      const skuId = Number(skuIdMatch[1])
      // 查找SKU
      const skuIndex = mockSkuList.findIndex((sku) => Number(sku.id) === skuId)
      if (skuIndex === -1) {
        return {
          code: 404,
          data: null,
          message: 'SKU不存在',
        }
      }
      // 更新上架状态
      mockSkuList[skuIndex].skuSaleStatus = 1
      // 返回响应
      return {
        code: 200,
        data: {
          skuSaleStatus: 1,
        },
        message: 'SKU上架成功',
      }
    },
  },
  // SKU下架API
  {
    url: '/api/product/sku/offSale(\\d+)',
    method: 'put',
    response: (request: any): any => {
      // 从URL中提取skuId
      const skuIdMatch = request.url.match(/offSale(\d+)/)
      if (!skuIdMatch) {
        return {
          code: 400,
          data: null,
          message: '参数错误：无效的URL格式',
        }
      }
      const skuId = Number(skuIdMatch[1])
      // 查找SKU
      const skuIndex = mockSkuList.findIndex((sku) => Number(sku.id) === skuId)
      if (skuIndex === -1) {
        return {
          code: 404,
          data: null,
          message: 'SKU不存在',
        }
      }
      // 更新下架状态
      mockSkuList[skuIndex].skuSaleStatus = 2
      // 返回响应
      return {
        code: 200,
        data: {
          skuSaleStatus: 2,
        },
        message: 'SKU下架成功',
      }
    },
  },

  // 获取SKU数据API
  {
    url: '/api/product/sku/SkuData(\\d+)',
    method: 'get',
    response: (request: any): any => {
      // 从URL中提取skuId
      const skuIdMatch = request.url.match(/SkuData(\d+)/)
      if (!skuIdMatch) {
        return {
          code: 400,
          data: null,
          message: '参数错误：无效的URL格式',
        }
      }
      const skuId = Number(skuIdMatch[1])
      // 查找SKU
      const sku = mockSkuList.find((sku) => Number(sku.id) === skuId)
      if (!sku) {
        return {
          code: 404,
          data: null,
          message: 'SKU不存在',
        }
      }
      // 返回SKU数据
      return {
        code: 200,
        data: sku,
        message: '获取SKU数据成功',
      }
    },
  },

  // 删除SKU API
  {
    url: '/api/product/sku/delete(\\d+)',
    method: 'delete',
    response: (request: any): any => {
      // 从URL中提取skuId
      const skuIdMatch = request.url.match(/delete(\d+)/)
      if (!skuIdMatch) {
        return {
          code: 400,
          data: null,
          message: '参数错误：无效的URL格式',
        }
      }
      const skuId = Number(skuIdMatch[1])
      // 查找SKU索引
      const skuIndex = mockSkuList.findIndex((sku) => Number(sku.id) === skuId)
      if (skuIndex === -1) {
        return {
          code: 404,
          data: null,
          message: 'SKU不存在',
        }
      }
      // 删除SKU
      mockSkuList.splice(skuIndex, 1)
      // 返回响应
      return {
        code: 200,
        data: null,
        message: '删除SKU成功',
      }
    },
  },
]

export default mock
