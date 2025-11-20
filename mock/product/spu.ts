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

  // 增加品牌名称修饰词，使SPU名称更丰富多样
  const productTypes = ['标准版', '旗舰版', '豪华版', '专业版', '青春版', '限量版']
  const productFeatures = ['Pro', 'Max', 'Ultra', 'Plus', 'Mini', 'Air']

  // 为每个三级分类生成更多记录（至少10条）
  validCategory3Ids.forEach((category3Id) => {
    // 为每个分类生成10-15个SPU记录，确保有足够的数据支持分页
    const recordsPerCategory = Math.floor(Math.random() * 6) + 10

    for (let i = 0; i < recordsPerCategory; i++) {
      // 循环使用品牌，确保每个分类有不同品牌的产品
      const brand = brands[(id - 1) % brands.length]
      const tmId = brand.id

      // 生成更丰富的SPU名称，结合品牌名、产品类型和特性
      const typeModifier = productTypes[Math.floor(Math.random() * productTypes.length)]
      const featureModifier =
        Math.random() > 0.5
          ? productFeatures[Math.floor(Math.random() * productFeatures.length)]
          : ''

      let spuName = `${brand.name} ${typeModifier}`
      if (featureModifier) {
        spuName += ` ${featureModifier}`
      }

      // 避免名称过长
      spuName = spuName.trim()

      // 生成1-3张图片，确保符合SpuImage接口定义
      const imageCount = Math.floor(Math.random() * 3) + 1
      const spuImageList: any[] = Array.from({ length: imageCount }, (_, imgIndex) => ({
        id: id * 10 + imgIndex + 1, // 确保唯一ID
        imageUrl: generateImageUrl(id, imgIndex),
        imageName: `${spuName}图片${imgIndex + 1}`,
        spuId: id,
      }))

      // 生成1-2张海报
      const posterCount = Math.floor(Math.random() * 2) + 1
      const spuPosterList: any[] = Array.from({ length: posterCount }, (_, posterIndex) => ({
        id: id * 100 + posterIndex + 1, // 确保唯一ID
        posterUrl: generatePosterUrl(id, posterIndex),
        spuId: id,
      }))

      // 添加到列表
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

  // 确保总数据量至少为100条，这样即使只有少数几个分类，也能保证有足够的数据用于分页
  const targetTotalCount = 100
  const additionalCount = Math.max(0, targetTotalCount - spuList.length)

  for (let i = 0; i < additionalCount; i++) {
    // 随机选择一个三级分类
    const category3Id = validCategory3Ids[Math.floor(Math.random() * validCategory3Ids.length)]
    // 循环使用品牌
    const brand = brands[(id - 1) % brands.length]
    const tmId = brand.id

    // 生成更丰富的SPU名称
    const typeModifier = productTypes[Math.floor(Math.random() * productTypes.length)]
    const featureModifier =
      Math.random() > 0.5 ? productFeatures[Math.floor(Math.random() * productFeatures.length)] : ''

    let spuName = `${brand.name} ${typeModifier}`
    if (featureModifier) {
      spuName += ` ${featureModifier}`
    }

    spuName = spuName.trim()

    // 生成图片和海报
    const imageCount = Math.floor(Math.random() * 3) + 1
    const spuImageList = Array.from({ length: imageCount }, (_, imgIndex) => ({
      id: id * 10 + imgIndex + 1,
      imageUrl: generateImageUrl(id, imgIndex),
      imageName: `${spuName}图片${imgIndex + 1}`,
      spuId: id,
    }))

    const posterCount = Math.floor(Math.random() * 2) + 1
    const spuPosterList = Array.from({ length: posterCount }, (_, posterIndex) => ({
      id: id * 100 + posterIndex + 1,
      posterUrl: generatePosterUrl(id, posterIndex),
      spuId: id,
    }))

    // 添加到列表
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
  const spuSaleAttrs = selectedBaseAttrs.map((baseAttr) => {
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
    const saleAttrValueList = saleAttrValues.map((value, valueIndex) => ({
      id: valueIndex + 1, // 简单的id生成，确保唯一
      saleAttrValueName: value,
      baseSaleAttrId: Number(baseAttr.id!),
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
export const spuList = createSpuList()

// 为每个SPU创建销售属性列表
const spuSaleAttrMap: any = new Map()
spuList.forEach((spu) => {
  spuSaleAttrMap.set(spu.id, createSpuSaleAttrs(spu.id))
})

// 处理图片列表
function processImageList(imageList: any[], spuId: string) {
  return imageList.map((image, index) => ({
    id: Number(`${spuId}0${index + 1}`),
    spuId: Number(spuId),
    imageName: image.imageName || `图片${index + 1}`,
    imageUrl: image.imageUrl || generateImageUrl(Number(spuId), index),
  }))
}

// 处理海报列表
function processPosterList(posterList: any[], spuId: string) {
  return posterList.map((poster, index) => ({
    id: Number(`${spuId}00${index + 1}`),
    spuId: Number(spuId),
    posterUrl: poster.posterUrl || generatePosterUrl(Number(spuId), index),
  }))
}

// SPU相关的Mock接口
const mock: MockMethod[] = [
  {
    url: '/api/product/spu/sale-attr/base-list',
    method: 'get',
    response: (): any => {
      // 返回所有的基础销售属性 - 确保符合BaseSaleAttr接口定义
      // 为每个基础销售属性设置固定的spuId为0（符合接口要求）
      // 严格按照BaseSaleAttr接口返回，不包含saleAttrValueList字段
      const baseSaleAttrsWithSpuId = baseSaleAttrs.map((attr: any) => ({
        id: attr.id,
        spuId: 0,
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

      // 检查是否有足够的数据支持分页
      const hasEnoughData = total > pageSize
      const paginationInfo = hasEnoughData
        ? `该分类下共有${total}条数据，当前显示第${pageNum}页，共${Math.ceil(total / pageSize)}页`
        : `该分类下数据较少，仅有${total}条，建议调整分页大小`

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
        message: `${paginationInfo} - 数据加载成功`,
        // 添加调试信息，帮助开发人员了解数据情况
        _debug: {
          totalSpuCount: spuList.length,
          category3Id: category3Id,
          filteredCount: total,
          hasMultiplePages: hasEnoughData,
        },
      }
    },
  },
  // 新增SPU
  {
    url: '/api/product/spu/add',
    method: 'post',
    response: (request: any): any => {
      const spuData = request.body
      const newSpuId = Math.max(...spuList.map((spu) => spu.id)) + 1

      // 处理数据
      const newSpu = {
        ...spuData,
        id: newSpuId,
        spuImageList: processImageList(spuData.spuImageList || [], String(newSpuId)),
        spuPosterList: processPosterList(spuData.spuPosterList || [], String(newSpuId)),
      }

      // 添加到模拟数据中
      spuList.unshift(newSpu)

      // 处理销售属性
      if (spuData.saleAttrList && spuData.saleAttrList.length > 0) {
        const saleAttrs = spuData.saleAttrList.map((attr: any) => ({
          ...attr,
          id: Number(attr.id),
          spuId: newSpuId,
          saleAttrValueList:
            attr.saleAttrValueList?.map((value: any, index: number) => ({
              ...value,
              id: Number(value.id || `${newSpuId}${attr.id}${index}`),
              baseSaleAttrId: Number(attr.id),
            })) || [],
        }))
        spuSaleAttrMap.set(newSpuId, saleAttrs)
      } else {
        // 如果没有销售属性，使用默认生成的
        spuSaleAttrMap.set(newSpuId, createSpuSaleAttrs(newSpuId))
      }

      return {
        code: 200,
        data: {
          id: newSpuId,
          name: newSpu.spuName,
        },
        message: '添加成功',
      }
    },
  },
  // 更新SPU
  {
    url: '/api/product/spu/update',
    method: 'put',
    response: (request: any): any => {
      const spuData = request.body
      const spuId = spuData.id

      // 查找并更新现有SPU
      const index = spuList.findIndex((item) => item.id === spuId)
      if (index === -1) {
        return {
          code: 404,
          data: null,
          message: 'SPU不存在',
        }
      }

      // 更新数据
      const updatedSpu = {
        ...spuList[index],
        ...spuData,
        spuImageList: processImageList(spuData.spuImageList || [], String(spuId)),
        spuPosterList: processPosterList(spuData.spuPosterList || [], String(spuId)),
      }

      spuList[index] = updatedSpu

      // 更新销售属性
      if (spuData.saleAttrList && spuData.saleAttrList.length > 0) {
        const saleAttrs = spuData.saleAttrList.map((attr: any) => ({
          ...attr,
          id: Number(attr.id),
          spuId: spuId,
          saleAttrValueList:
            attr.saleAttrValueList?.map((value: any) => ({
              ...value,
              id: Number(value.id),
              baseSaleAttrId: Number(attr.id),
            })) || [],
        }))
        spuSaleAttrMap.set(spuId, saleAttrs)
      }

      return {
        code: 200,
        data: {
          id: spuId,
          name: updatedSpu.spuName,
        },
        message: '更新成功',
      }
    },
  },
  // 删除SPU
  {
    url: '/api/product/spu/delete(\\d+)',
    method: 'delete',
    response: (request: any): any => {
      // 从URL中提取spuId
      const spuIdMatch = request.url.match(/delete(\d+)/)
      if (!spuIdMatch) {
        return {
          code: 400,
          data: null,
          message: '参数错误：无效的SPU ID格式',
        }
      }
      const spuId = Number(spuIdMatch[1])
      // 查找并删除现有SPU
      const index = spuList.findIndex((item) => item.id === spuId)
      if (index === -1) {
        return {
          code: 404,
          data: null,
          message: 'SPU不存在',
        }
      }
      spuList.splice(index, 1)
      spuSaleAttrMap.delete(spuId)
      return {
        code: 200,
        data: null,
        message: '删除成功',
      }
    },
  },
  // 获取单个SPU详情
  {
    url: '/api/product/spu/get/:spuId',
    method: 'get',
    response: (request: any): any => {
      const spuId = Number(request.params.spuId)
      const spu = spuList.find((item) => item.id === spuId)

      if (!spu) {
        return {
          code: 404,
          data: null,
          message: 'SPU不存在',
        }
      }

      return {
        code: 200,
        data: spu,
        message: 'success',
      }
    },
  },
]

export default mock
