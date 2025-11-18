/* eslint-disable @typescript-eslint/no-explicit-any */
import { MockMethod } from 'vite-plugin-mock'

// 生成随机SKU ID
const generateSkuId = (): number => {
  return 100000 + Math.floor(Math.random() * 900000)
}

// 生成随机价格
const generatePrice = (min: number = 99, max: number = 9999): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// 生成随机重量（克）
const generateWeight = (min: number = 10, max: number = 5000): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// 生成SKU描述
const generateSkuDescription = (spuName: string, specs: string[]): string => {
  return `${spuName} - ${specs.join('、')}。高品质材料精心打造，经久耐用。`
}

// 生成SKU图片URL
const generateSkuImgUrl = (): string => {
  // 模拟的图片URL集合
  const imgUrls = [
    'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    'https://fuss10.elemecdn.com/b/6c/3f35396d3632a30672be09a794836jpeg.jpeg',
    'https://fuss10.elemecdn.com/8/27/f01c15bb73e1ef3793e64e6b7bbccjpeg.jpeg',
    'https://fuss10.elemecdn.com/1/8e/aeffeb4de74e2fde4bd74fc7b4486jpeg.jpeg',
    'https://fuss10.elemecdn.com/c/6c/b355a4aea4ba61473a1e86b521b1fjpeg.jpeg',
  ]
  return imgUrls[Math.floor(Math.random() * imgUrls.length)]
}

// 模拟SKU数据列表
const mockSkuList: any[] = [
  // 智能手机SKU示例
  {
    id: 100001,
    category3Id: 10101,
    spuId: 1001,
    tmId: 1,
    skuName: 'iPhone 15 暗夜紫 256GB',
    price: 6999,
    weight: 171,
    description: 'iPhone 15 暗夜紫 256GB，全新设计，A17 Pro芯片，支持USB-C接口。',
    skuImgUrl: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    skuAttrIdList: [
      { attrId: 1001, attrValueId: 1 },
      { attrId: 1002, attrValueId: 1 },
      { attrId: 1003, attrValueId: 1 },
      { attrId: 1004, attrValueId: 2 },
    ],
    skuSaleAttrIdList: [
      { SaleAttrId: 1, SaleAttrValueId: 1 },
      { SaleAttrId: 4, SaleAttrValueId: 2 },
    ],
  },
  {
    id: 100002,
    category3Id: 10101,
    spuId: 1001,
    tmId: 1,
    skuName: 'iPhone 15 星耀白 128GB',
    price: 5999,
    weight: 171,
    description: 'iPhone 15 星耀白 128GB，全新设计，A17 Pro芯片，支持USB-C接口。',
    skuImgUrl: 'https://fuss10.elemecdn.com/b/6c/3f35396d3632a30672be09a794836jpeg.jpeg',
    skuAttrIdList: [
      { attrId: 1001, attrValueId: 1 },
      { attrId: 1002, attrValueId: 1 },
      { attrId: 1003, attrValueId: 3 },
      { attrId: 1004, attrValueId: 1 },
    ],
    skuSaleAttrIdList: [
      { SaleAttrId: 1, SaleAttrValueId: 3 },
      { SaleAttrId: 4, SaleAttrValueId: 1 },
    ],
  },
  // 蓝牙耳机SKU示例
  {
    id: 100003,
    category3Id: 10201,
    spuId: 1002,
    tmId: 2,
    skuName: 'AirPods Pro 2 白色 主动降噪',
    price: 1899,
    weight: 5,
    description: 'AirPods Pro 2 白色，主动降噪功能，空间音频，更长续航。',
    skuImgUrl: 'https://fuss10.elemecdn.com/8/27/f01c15bb73e1ef3793e64e6b7bbccjpeg.jpeg',
    skuAttrIdList: [
      { attrId: 1101, attrValueId: 1 },
      { attrId: 1102, attrValueId: 1 },
      { attrId: 1103, attrValueId: 1 },
      { attrId: 1104, attrValueId: 3 },
    ],
    skuSaleAttrIdList: [
      { SaleAttrId: 1, SaleAttrValueId: 1 },
      { SaleAttrId: 7, SaleAttrValueId: 1 },
    ],
  },
  // 轻薄本SKU示例
  {
    id: 100004,
    category3Id: 20101,
    spuId: 1003,
    tmId: 3,
    skuName: 'MacBook Pro 14英寸 M3 Pro 16GB 512GB',
    price: 16999,
    weight: 1600,
    description: 'MacBook Pro 14英寸，搭载M3 Pro芯片，16GB内存，512GB SSD，专业级性能。',
    skuImgUrl: 'https://fuss10.elemecdn.com/1/8e/aeffeb4de74e2fde4bd74fc7b4486jpeg.jpeg',
    skuAttrIdList: [
      { attrId: 2001, attrValueId: 5 },
      { attrId: 2002, attrValueId: 3 },
      { attrId: 2003, attrValueId: 2 },
      { attrId: 2004, attrValueId: 2 },
    ],
    skuSaleAttrIdList: [
      { SaleAttrId: 2, SaleAttrValueId: 1 },
      { SaleAttrId: 3, SaleAttrValueId: 2 },
      { SaleAttrId: 4, SaleAttrValueId: 2 },
    ],
  },
]

// Mock API配置
export default [
  // 添加SKU接口
  {
    url: '/api/product/sku/add',
    method: 'post',
    response: ({ body }) => {
      // 验证必填字段
      if (!body || !body.category3Id || !body.spuId || !body.tmId) {
        return {
          code: 400,
          message: '缺少必要的请求参数',
          data: null,
        }
      }

      // 创建新的SKU数据
      const newSku = {
        id: generateSkuId(),
        category3Id: Number(body.category3Id),
        spuId: Number(body.spuId),
        tmId: Number(body.tmId),
        skuName: body.skuName || '未命名SKU',
        price: body.price || generatePrice(),
        weight: body.weight || generateWeight(),
        description: body.description || generateSkuDescription(body.skuName || '未命名SKU', []),
        skuImgUrl: body.skuImgUrl || generateSkuImgUrl(),
        skuAttrIdList: body.skuAttrIdList || [],
        skuSaleAttrIdList: body.skuSaleAttrIdList || [],
      }

      // 将新SKU添加到模拟数据列表
      mockSkuList.push(newSku)

      // 返回成功响应
      return {
        code: 200,
        message: '添加成功',
        data: newSku,
      }
    },
  },

  // 根据SPU ID获取SKU列表
  {
    url: '/api/product/sku/list/:spuId',
    method: 'get',
    response: ({ query }) => {
      const spuId = Number(query.spuId)
      const skuList = mockSkuList.filter((sku) => sku.spuId === spuId)

      return {
        code: 200,
        message: '查询成功',
        data: skuList,
      }
    },
  },

  // 上架SKU
  {
    url: '/api/product/sku/onSale/:skuId',
    method: 'get',
    response: ({ query }) => {
      const skuId = Number(query.skuId)
      const skuIndex = mockSkuList.findIndex((sku) => sku.id === skuId)

      if (skuIndex === -1) {
        return {
          code: 404,
          message: 'SKU不存在',
          data: null,
        }
      }

      // 模拟上架操作
      mockSkuList[skuIndex].isOnSale = 1

      return {
        code: 200,
        message: '上架成功',
        data: null,
      }
    },
  },

  // 下架SKU
  {
    url: '/api/product/sku/cancelSale/:skuId',
    method: 'get',
    response: ({ query }) => {
      const skuId = Number(query.skuId)
      const skuIndex = mockSkuList.findIndex((sku) => sku.id === skuId)

      if (skuIndex === -1) {
        return {
          code: 404,
          message: 'SKU不存在',
          data: null,
        }
      }

      // 模拟下架操作
      mockSkuList[skuIndex].isOnSale = 0

      return {
        code: 200,
        message: '下架成功',
        data: null,
      }
    },
  },

  // 删除SKU
  {
    url: '/api/product/sku/delete/:skuId',
    method: 'delete',
    response: ({ query }) => {
      const skuId = Number(query.skuId)
      const skuIndex = mockSkuList.findIndex((sku) => sku.id === skuId)

      if (skuIndex === -1) {
        return {
          code: 404,
          message: 'SKU不存在',
          data: null,
        }
      }

      // 从列表中删除SKU
      mockSkuList.splice(skuIndex, 1)

      return {
        code: 200,
        message: '删除成功',
        data: null,
      }
    },
  },

  // 根据SKU ID获取SKU详情
  {
    url: '/api/product/sku/get/:skuId',
    method: 'get',
    response: ({ query }) => {
      const skuId = Number(query.skuId)
      const sku = mockSkuList.find((sku) => sku.id === skuId)

      if (!sku) {
        return {
          code: 404,
          message: 'SKU不存在',
          data: null,
        }
      }

      return {
        code: 200,
        message: '查询成功',
        data: sku,
      }
    },
  },
] as MockMethod[]

// 导出mock数据，供其他模块使用
export { mockSkuList }
