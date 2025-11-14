/* eslint-disable @typescript-eslint/no-explicit-any */
import { MockMethod } from 'vite-plugin-mock'
// 导入品牌列表
import { createTrademarkList } from './tradmark'
// 导入分类列表
import { category3List } from './category'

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
function createSpuList() {
  const spuList: any[] = []
  let id = 1
  
  // 首先为每个三级分类生成至少3个记录
  validCategory3Ids.forEach(category3Id => {
    // 为每个分类生成3个SPU记录
    for (let i = 0; i < 3; i++) {
      // 循环使用品牌，确保每个分类有不同品牌的产品
      const brand = brands[(id - 1) % brands.length]
      const tmId = brand.id
      const spuName = brand.name // 直接使用品牌名称作为SPU名称

      // 生成1-3张图片，确保符合SpuImage接口定义
      const imageCount = Math.floor(Math.random() * 3) + 1
      const spuImageList = Array.from({ length: imageCount }, (_, imgIndex) => ({
        id: id * 10 + imgIndex + 1, // 确保唯一ID
        imageUrl: generateImageUrl(id, imgIndex),
        spuId: id,
      }))

      // 生成1-2张海报，确保符合SpuPoster接口定义
      const posterCount = Math.floor(Math.random() * 2) + 1
      const spuPosterList = Array.from({ length: posterCount }, (_, posterIndex) => ({
        id: id * 100 + posterIndex + 1, // 确保唯一ID
        posterUrl: generatePosterUrl(id, posterIndex),
        spuId: id,
      }))

      // 确保返回的数据完全符合SpuData接口定义
      spuList.push({
        id: id, // 确保类型正确
        category3Id: category3Id, // 确保类型正确
        description: generateDescription(spuName),
        spuName: spuName,
        spuImageList: spuImageList, // 确保数组结构正确
        spuPosterList: spuPosterList, // 确保数组结构正确
        tmId: tmId, // 确保类型正确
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

    // 生成1-3张图片，确保符合SpuImage接口定义
    const imageCount = Math.floor(Math.random() * 3) + 1
    const spuImageList = Array.from({ length: imageCount }, (_, imgIndex) => ({
      id: id * 10 + imgIndex + 1, // 确保唯一ID
      imageUrl: generateImageUrl(id, imgIndex),
      spuId: id,
    }))

    // 生成1-2张海报，确保符合SpuPoster接口定义
    const posterCount = Math.floor(Math.random() * 2) + 1
    const spuPosterList = Array.from({ length: posterCount }, (_, posterIndex) => ({
      id: id * 100 + posterIndex + 1, // 确保唯一ID
      posterUrl: generatePosterUrl(id, posterIndex),
      spuId: id,
    }))

    // 确保返回的数据完全符合SpuData接口定义
    spuList.push({
      id: id, // 确保类型正确
      category3Id: category3Id, // 确保类型正确
      description: generateDescription(spuName),
      spuName: spuName,
      spuImageList: spuImageList, // 确保数组结构正确
      spuPosterList: spuPosterList, // 确保数组结构正确
      tmId: tmId, // 确保类型正确
    })
    
    id++
  }
  
  return spuList
}

// 创建SPU列表
const spuList = createSpuList()

// SPU相关的Mock接口
const mock: MockMethod[] = [
  {
    url: '/api/product/spu/spu-list',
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
]

export default mock
