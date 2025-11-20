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
    skuAttrIdList: [
      { attrId: 1, attrValueId: 1 },
      { attrId: 2, attrValueId: 2 },
    ],
    skuSaleAttrIdList: [
      { SaleAttrId: 1, SaleAttrValueId: 1 },
      { SaleAttrId: 2, SaleAttrValueId: 2 },
    ],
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
    skuAttrIdList: [
      { attrId: 1, attrValueId: 1 },
      { attrId: 2, attrValueId: 3 },
    ],
    skuSaleAttrIdList: [
      { SaleAttrId: 1, SaleAttrValueId: 1 },
      { SaleAttrId: 2, SaleAttrValueId: 2 },
    ],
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
      skuAttrIdList: [
        {
          attrId: Math.floor(1 + Math.random() * 5),
          attrValueId: Math.floor(1 + Math.random() * 10),
        },
        {
          attrId: Math.floor(6 + Math.random() * 5),
          attrValueId: Math.floor(11 + Math.random() * 10),
        },
      ],
      skuSaleAttrIdList: [
        {
          SaleAttrId: Math.floor(1 + Math.random() * 3),
          SaleAttrValueId: Math.floor(1 + Math.random() * 5),
        },
        {
          SaleAttrId: Math.floor(4 + Math.random() * 3),
          SaleAttrValueId: Math.floor(6 + Math.random() * 5),
        },
      ],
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
        skuAttrIdList: Array.isArray(skuData.skuAttrIdList) ? skuData.skuAttrIdList : [],
        skuSaleAttrIdList: Array.isArray(skuData.skuSaleAttrIdList)
          ? skuData.skuSaleAttrIdList
          : [],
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
]

export default mock
