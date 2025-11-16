/* eslint-disable @typescript-eslint/no-explicit-any */
import { MockMethod } from 'vite-plugin-mock'
// 导入品牌列表
import { createTrademarkList } from './tradmark'
// 导入分类列表
import { category3List } from './category'

// 基础销售属性列表
const baseSaleAttrs: any = [
  { id: 1, saleAttrName: '颜色' },
  { id: 2, saleAttrName: '尺寸' },
  { id: 3, saleAttrName: '内存' },
  { id: 4, saleAttrName: '存储容量' },
  { id: 5, saleAttrName: '网络制式' },
  { id: 6, saleAttrName: '口味' },
  { id: 7, saleAttrName: '版本' },
  { id: 8, saleAttrName: '材质' },
  { id: 9, saleAttrName: '规格' },
  { id: 10, saleAttrName: '包装' },
]

// 使用category.ts中的三级分类ID作为有效的分类ID列表
const validCategory3Ids = category3List.map((item) => item.id)

// 使用tradmark.ts中的品牌列表
const trademarkList = createTrademarkList()
// 提取品牌信息，只包含id和name
const brands = trademarkList.map(({ id, name }) => ({ id, name }))

// 生成更丰富的产品描述
const generateDescription = (spuName: string) => {
  const descriptions = [
    `${spuName}采用行业领先技术，为您带来卓越的使用体验。高品质材料精心打造，经久耐用。`,
    `全新${spuName}，融合创新设计与实用功能。性能强劲，操作简便，是您工作和生活的得力助手。`,
    `${spuName}，品质保证，值得信赖。人性化设计，满足您的各种需求，让生活更加便捷舒适。`,
    `精选材质制作的${spuName}，不仅外观精美，更注重内在品质。先进工艺，卓越性能，给您带来全新体验。`,
    `专业级${spuName}，为追求卓越的您量身定制。精湛工艺，出色性能，满足您的专业需求。`,
  ]

  // 随机选择一个描述模板
  const baseDescription = descriptions[Math.floor(Math.random() * descriptions.length)]

  // 添加一些随机特性，增加描述多样性
  const features = [
    '节能环保，省电省心。',
    '智能互联，轻松掌控。',
    '超长续航，持久使用。',
    '高清显示，视觉盛宴。',
    '快速响应，流畅体验。',
    '安全可靠，使用无忧。',
    '便携轻巧，随身携带。',
    '大容量存储，满足需求。',
  ]

  // 随机选择1-3个特性添加到描述中
  const featureCount = Math.floor(Math.random() * 3) + 1
  let additionalFeatures = ''

  for (let i = 0; i < featureCount; i++) {
    const randomFeature = features[Math.floor(Math.random() * features.length)]
    additionalFeatures += ` ${randomFeature}`
  }

  return baseDescription + additionalFeatures
}

// 生成随机图片URL
const generateImageUrl = (id: number, index: number) => {
  return `https://picsum.photos/seed/spu${id}img${index}/400/400`
}

// 生成随机海报URL
const generatePosterUrl = (id: number, index: number) => {
  return `https://picsum.photos/seed/spu${id}poster${index}/800/400`
}

// 生成SPU模拟数据
function createSpuList(): any[] {
  const spuList: any[] = []
  let id = 1

  // 首先为每个三级分类生成至少3个记录
  validCategory3Ids.forEach((category3Id) => {
    // 为每个分类生成3个SPU记录
    for (let i = 0; i < 3; i++) {
      // 循环使用品牌，确保每个分类有不同品牌的产品
      const brand = brands[(id - 1) % brands.length]
      const tmId = brand.id
      const spuName = brand.name // 直接使用品牌名称作为SPU名称

      // 生成1-3张图片，确保符合SpuImage接口定义（添加必填的imageName字段）
      const imageCount = Math.floor(Math.random() * 3) + 1
      const spuImageList: any[] = Array.from({ length: imageCount }, (_, imgIndex) => ({
        id: id * 10 + imgIndex + 1, // 确保唯一ID
        imageUrl: generateImageUrl(id, imgIndex),
        imageName: `${spuName}图片${imgIndex + 1}`, // 添加必填的imageName字段
        spuId: id,
      }))

      // 生成1-2张海报，确保符合SpuPoster接口定义
      const posterCount = Math.floor(Math.random() * 2) + 1
      const spuPosterList: any[] = Array.from({ length: posterCount }, (_, posterIndex) => ({
        id: id * 100 + posterIndex + 1, // 确保唯一ID
        posterUrl: generatePosterUrl(id, posterIndex),
        spuId: id,
      }))

      // 确保返回的数据完全符合SpuData接口定义
      spuList.push({
        id: id,
        category3Id: category3Id,
        description: generateDescription(spuName),
        spuName: spuName,
        spuImageList: spuImageList,
        spuPosterList: spuPosterList,
        tmId: tmId,
      })

      id++
    }
  })

  // 确保总数据量至少为30条，如果不够则补充
  const additionalCount = Math.max(0, 30 - spuList.length)
  for (let i = 0; i < additionalCount; i++) {
    // 随机选择一个三级分类
    const category3Id = validCategory3Ids[Math.floor(Math.random() * validCategory3Ids.length)]
    // 循环使用品牌
    const brand = brands[(id - 1) % brands.length]
    const tmId = brand.id
    const spuName = brand.name // 直接使用品牌名称作为SPU名称

    // 生成1-3张图片，确保符合SpuImage接口定义（添加必填的imageName字段）
    const imageCount = Math.floor(Math.random() * 3) + 1
    const spuImageList: SpuImage[] = Array.from({ length: imageCount }, (_, imgIndex) => ({
      id: id * 10 + imgIndex + 1, // 确保唯一ID
      imageUrl: generateImageUrl(id, imgIndex),
      imageName: `${spuName}图片${imgIndex + 1}`, // 添加必填的imageName字段
      spuId: id,
    }))

    // 生成1-2张海报，确保符合SpuPoster接口定义
    const posterCount = Math.floor(Math.random() * 2) + 1
    const spuPosterList: SpuPoster[] = Array.from({ length: posterCount }, (_, posterIndex) => ({
      id: id * 100 + posterIndex + 1, // 确保唯一ID
      posterUrl: generatePosterUrl(id, posterIndex),
      spuId: id,
    }))

    // 确保返回的数据完全符合SpuData接口定义
    spuList.push({
      id: id,
      category3Id: category3Id,
      description: generateDescription(spuName),
      spuName: spuName,
      spuImageList: spuImageList,
      spuPosterList: spuPosterList,
      tmId: tmId,
    })

    id++
  }

  return spuList
}

// 为指定SPU生成销售属性列表
function createSpuSaleAttrs(spuId: number): any[] {
  // 为每个SPU随机选择3-6个基础销售属性
  const saleAttrCount = Math.floor(Math.random() * 4) + 3
  const selectedBaseAttrs = [...baseSaleAttrs]
    .sort(() => 0.5 - Math.random())
    .slice(0, saleAttrCount)
    .map((attr) => ({ ...attr, spuId }))

  // 为每个销售属性生成对应的销售属性值
  const spuSaleAttrs: SpuSaleAttr[] = selectedBaseAttrs.map((baseAttr) => {
    // 使用baseAttr.id作为SpuSaleAttr的id，确保两者一致
    const saleAttrId = baseAttr.id // 这里id一定存在，因为我们在baseSaleAttrs中明确定义了
    let saleAttrValues: string[] = []

    // 根据不同的属性名称生成对应的属性值
    switch (baseAttr.saleAttrName) {
      case '颜色':
        saleAttrValues = ['红色', '蓝色', '黑色', '白色', '金色']
          .sort(() => 0.5 - Math.random())
          .slice(0, Math.floor(Math.random() * 3) + 2)
        break
      case '尺寸':
        saleAttrValues = ['S', 'M', 'L', 'XL', 'XXL']
          .sort(() => 0.5 - Math.random())
          .slice(0, Math.floor(Math.random() * 3) + 2)
        break
      case '内存':
        saleAttrValues = ['4GB', '6GB', '8GB', '12GB', '16GB']
          .sort(() => 0.5 - Math.random())
          .slice(0, Math.floor(Math.random() * 3) + 2)
        break
      case '存储容量':
        saleAttrValues = ['64GB', '128GB', '256GB', '512GB', '1TB']
          .sort(() => 0.5 - Math.random())
          .slice(0, Math.floor(Math.random() * 3) + 2)
        break
      case '网络制式':
        saleAttrValues = ['4G', '5G', '全网通']
          .sort(() => 0.5 - Math.random())
          .slice(0, Math.floor(Math.random() * 2) + 2)
        break
      default:
        // 为其他属性生成通用的属性值
        saleAttrValues = ['选项1', '选项2', '选项3', '选项4']
          .sort(() => 0.5 - Math.random())
          .slice(0, Math.floor(Math.random() * 2) + 2)
    }

    // 生成销售属性值列表 - 符合SpuSaleAttrValue接口定义
    const saleAttrValueList: any[] = saleAttrValues.map((value, valueIndex) => ({
      id: valueIndex + 1, // 简单的id生成，确保唯一
      spuId: spuId,
      saleAttrValueName: value,
      baseSaleAttrId: baseAttr.id!,
    }))

    return {
      id: saleAttrId!,
      spuId: spuId,
      saleAttrName: baseAttr.saleAttrName,
      saleAttrValueList: saleAttrValueList,
    }
  })

  return spuSaleAttrs
}

// 创建SPU列表
const spuList = createSpuList()

// 为每个SPU创建销售属性列表
const spuSaleAttrMap: any = new Map()
spuList.forEach((spu) => {
  spuSaleAttrMap.set(spu.id, createSpuSaleAttrs(spu.id))
})

// SPU相关的Mock接口
const mock: MockMethod[] = [
  {
    url: '/api/product/spu/sale-attr/add',
    method: 'post',
    response: (request: any): any => {
      // 获取请求体数据
      const data = request.body || {}
      // 验证必要参数（根据BaseSaleAttr接口，id、spuId和saleAttrName都是必需的）
      if (
        data.id === undefined ||
        data.id === null ||
        data.spuId === undefined ||
        data.spuId === null ||
        !data.saleAttrName
      ) {
        return {
          code: 400,
          data: null,
          message: '参数错误：缺少必要的参数',
        }
      }

      // 验证spuId是否有效
      const spuId = Number(data.spuId)
      const isValidSpuId = spuList.some((spu: any) => spu.id === spuId)
      if (!isValidSpuId) {
        return {
          code: 404,
          data: null,
          message: `SPU ID为${data.spuId}不存在`,
        }
      }

      // 模拟添加销售属性
      // 检查该SPU是否已有销售属性列表
      if (!spuSaleAttrMap.has(spuId)) {
        spuSaleAttrMap.set(spuId, [])
      }

      // 检查是否已存在相同名称的销售属性
      const existingAttr = spuSaleAttrMap
        .get(spuId)
        .find((attr: any) => attr.saleAttrName === data.saleAttrName)

      if (existingAttr) {
        return {
          code: 400,
          data: null,
          message: `销售属性"${data.saleAttrName}"已存在`,
        }
      }

      // 创建新的销售属性（严格符合BaseSaleAttr接口，使用传入的id）
      const newBaseAttr = {
        id: data.id,
        spuId: spuId,
        saleAttrName: data.saleAttrName,
      }

      // 添加到销售属性列表时包含完整的属性结构（包括saleAttrValueList）
      const newSaleAttr = {
        ...newBaseAttr,
        saleAttrValueList: [],
      }

      const saleAttrs = spuSaleAttrMap.get(spuId)
      saleAttrs.push(newSaleAttr)
      spuSaleAttrMap.set(spuId, saleAttrs)

      // 模拟成功添加销售属性，返回创建的销售属性对象（严格符合BaseSaleAttr类型）
      return {
        code: 200,
        data: newBaseAttr,
        message: 'success',
      }
    },
  },
  {
    url: '/api/product/spu/sale-attr/base-list:spuId',
    method: 'get',
    response: (request: any): any => {
      // 从URL中提取spuId
      const spuIdMatch = request.url.match(/base-list(\d+)/)
      if (!spuIdMatch) {
        return {
          code: 400,
          data: null,
          message: '参数错误：无效的SPU ID格式',
        }
      }

      const spuId = Number(spuIdMatch[1])

      // 验证spuId是否有效
      const isValidSpuId = spuList.some((spu) => spu.id === spuId)
      if (!isValidSpuId) {
        return {
          code: 404,
          data: null,
          message: `SPU ID为${spuId}不存在`,
        }
      }

      // 返回所有的基础销售属性 - 确保符合BaseSaleAttr接口定义
      // 为每个基础销售属性添加spuId字段以符合接口要求
      // 严格按照BaseSaleAttr接口返回，不包含saleAttrValueList字段
      const baseSaleAttrsWithSpuId = baseSaleAttrs.map((attr) => ({
        id: attr.id,
        spuId: spuId,
        saleAttrName: attr.saleAttrName,
      }))
      return {
        code: 200,
        data: baseSaleAttrsWithSpuId,
        message: 'success',
      }
    },
  },
  {
    url: '/api/product/spu/sale-attr/list:spuId',
    method: 'get',
    response: (request: any): any => {
      // 从URL中提取spuId
      const spuIdMatch = request.url.match(/list(\d+)/)
      if (!spuIdMatch) {
        return {
          code: 400,
          data: null,
          message: '参数错误：无效的SPU ID格式',
        }
      }

      const spuId = Number(spuIdMatch[1])

      // 验证spuId是否有效
      const isValidSpuId = spuList.some((spu) => spu.id === spuId)
      if (!isValidSpuId) {
        return {
          code: 404,
          data: null,
          message: `SPU ID为${spuId}不存在`,
        }
      }

      // 返回该SPU的销售属性列表
      return {
        code: 200,
        data: spuSaleAttrMap.get(spuId) || [],
        message: 'success',
      }
    },
  },
  {
    url: '/api/product/spu/list',
    method: 'get',
    response: (request: any): any => {
      // 获取查询参数
      const query = request.query || {}
      const category3Id = query.category3Id ? Number(query.category3Id) : null
      const pageNum = query.pageNum ? Number(query.pageNum) : 1
      const pageSize = query.pageSize ? Number(query.pageSize) : 5

      // 验证参数
      if (!category3Id || isNaN(category3Id)) {
        return {
          code: 400,
          data: null,
          message: '参数错误：必须提供有效的三级分类ID',
        }
      }

      if (!validCategory3Ids.includes(category3Id)) {
        return {
          code: 404,
          data: null,
          message: `三级分类ID为${category3Id}不存在`,
        }
      }

      // 过滤数据
      const filteredData = spuList.filter((spu) => spu.category3Id === category3Id)

      // 计算分页
      const total = filteredData.length
      const startIndex = (pageNum - 1) * pageSize
      const endIndex = startIndex + pageSize
      const paginatedData = filteredData.slice(startIndex, endIndex)

      // 返回符合RestfulRes<queryByPageRes<SpuData>>格式的响应
      return {
        code: 200,
        data: {
          records: paginatedData, // 分页记录
          total: total, // 总记录数
          pageNum: pageNum, // 当前页码
          pageSize: pageSize, // 每页记录数
          pages: Math.ceil(total / pageSize), // 总页数
        },
        message: 'success',
      }
    },
  },
  {
    url: '/api/product/spu/sale-attr/delete',
    method: 'delete',
    response: (request: any): any => {
      // 获取请求体数据
      const data = request.body || {}
      // 验证必要参数
      if (
        data.spuId === undefined ||
        data.spuId === null ||
        data.saleAttrId === undefined ||
        data.saleAttrId === null
      ) {
        return {
          code: 400,
          data: null,
          message: '参数错误：缺少必要的参数',
        }
      }

      // 验证spuId是否有效
      const spuId = Number(data.spuId)
      const isValidSpuId = spuList.some((spu: any) => spu.id === spuId)
      if (!isValidSpuId) {
        return {
          code: 404,
          data: null,
          message: `SPU ID为${spuId}不存在`,
        }
      }

      // 验证该SPU是否有销售属性列表
      if (!spuSaleAttrMap.has(spuId)) {
        return {
          code: 404,
          data: null,
          message: `SPU ID为${spuId}没有销售属性`,
        }
      }

      // 查找并删除指定的销售属性
      // 确保saleAttrId转换为Number类型，避免类型不匹配问题
      const saleAttrId = Number(data.saleAttrId)
      const saleAttrs = spuSaleAttrMap.get(spuId)

      // 优化查找逻辑，确保能正确找到用户添加的属性
      // 严格使用Number类型进行比较，避免类型转换导致的匹配问题
      const attrIndex = saleAttrs.findIndex((attr: any) => Number(attr.id) === saleAttrId)

      if (attrIndex === -1) {
        return {
          code: 404,
          data: null,
          message: `销售属性ID为${saleAttrId}不存在`,
        }
      }

      // 删除销售属性
      saleAttrs.splice(attrIndex, 1)
      spuSaleAttrMap.set(spuId, saleAttrs)

      // 返回成功响应
      return {
        code: 200,
        data: null,
        message: 'success',
      }
    },
  },
]

export default mock
