/* eslint-disable @typescript-eslint/no-explicit-any */
import { MockMethod } from 'vite-plugin-mock'
import { category3List } from './category'

const categoryAttrMap: Record<
  number,
  Array<{
    attrId: number // 属性唯一ID，用于前端识别和关联
    attrName: string // 属性名称，如'品牌'、'颜色'等
    attrValues: string[] // 属性值数组，包含该属性的所有可能取值
  }>
> = {
  // 手机数码类产品属性 (ID范围: 10101-19999)
  10101: [
    // 智能手机
    { attrId: 1001, attrName: '品牌', attrValues: ['苹果', '华为', '小米', 'OPPO', 'vivo'] },
    {
      attrId: 1002,
      attrName: '型号',
      attrValues: ['iPhone 15', 'Mate 60', '小米14', 'Reno 12', 'X100 Pro'],
    },
    {
      attrId: 1003,
      attrName: '颜色',
      attrValues: ['暗夜紫', '曜金黑', '星耀白', '碧海青', '樱花粉'],
    },
    { attrId: 1004, attrName: '存储容量', attrValues: ['128GB', '256GB', '512GB', '1TB'] },
  ],
  10201: [
    // 蓝牙耳机
    { attrId: 1101, attrName: '品牌', attrValues: ['AirPods', '华为', '小米', '索尼', 'JBL'] },
    { attrId: 1102, attrName: '类型', attrValues: ['真无线', '颈挂式', '头戴式'] },
    { attrId: 1103, attrName: '颜色', attrValues: ['白色', '黑色', '蓝色', '粉色'] },
    { attrId: 1104, attrName: '续航时间', attrValues: ['24小时', '30小时', '40小时', '50小时'] },
  ],

  // 电脑办公类产品属性 (ID范围: 20101-29999)
  20101: [
    // 轻薄本
    { attrId: 2001, attrName: '品牌', attrValues: ['联想', '戴尔', '惠普', '华硕', '苹果'] },
    { attrId: 2002, attrName: 'CPU', attrValues: ['i5', 'i7', 'i9', 'R5', 'R7'] },
    { attrId: 2003, attrName: '内存', attrValues: ['8GB', '16GB', '32GB', '64GB'] },
    { attrId: 2004, attrName: '硬盘', attrValues: ['256GB SSD', '512GB SSD', '1TB SSD'] },
  ],
  20201: [
    // 品牌整机
    { attrId: 2101, attrName: '品牌', attrValues: ['联想', '戴尔', '惠普', '华硕', '华为'] },
    { attrId: 2102, attrName: '用途', attrValues: ['办公', '游戏', '设计', '家用'] },
    { attrId: 2103, attrName: 'CPU', attrValues: ['i5', 'i7', 'R5', 'R7'] },
    { attrId: 2104, attrName: '内存', attrValues: ['8GB', '16GB', '32GB'] },
  ],
  // 家用电器类产品属性 (ID范围: 30101-39999)
  30101: [
    // 对开门冰箱
    { attrId: 3001, attrName: '品牌', attrValues: ['海尔', '美的', '西门子', '容声', '海信'] },
    { attrId: 3002, attrName: '容量', attrValues: ['500L', '600L', '700L', '800L'] },
    { attrId: 3003, attrName: '颜色', attrValues: ['银色', '金色', '灰色', '白色'] },
    { attrId: 3004, attrName: '能效等级', attrValues: ['一级', '二级', '三级'] },
  ],
  30201: [
    // 挂式空调
    { attrId: 3101, attrName: '品牌', attrValues: ['格力', '美的', '海尔', '海信', '奥克斯'] },
    { attrId: 3102, attrName: '匹数', attrValues: ['1匹', '1.5匹', '2匹', '3匹'] },
    { attrId: 3103, attrName: '制冷量', attrValues: ['2600W', '3500W', '5000W', '7200W'] },
    { attrId: 3104, attrName: '能效等级', attrValues: ['一级', '二级', '三级'] },
  ],
  // 服装鞋帽类产品属性 (ID范围: 40101-49999)
  40101: [
    // T恤
    { attrId: 4001, attrName: '品牌', attrValues: ['耐克', '阿迪达斯', '李宁', '安踏', '优衣库'] },
    { attrId: 4002, attrName: '颜色', attrValues: ['白色', '黑色', '红色', '蓝色', '灰色'] },
    { attrId: 4003, attrName: '尺码', attrValues: ['S', 'M', 'L', 'XL', 'XXL'] },
    { attrId: 4004, attrName: '材质', attrValues: ['纯棉', '混纺', '聚酯纤维', '亚麻'] },
  ],
  40301: [
    // 运动鞋
    { attrId: 4101, attrName: '品牌', attrValues: ['耐克', '阿迪达斯', '李宁', '安踏', '乔丹'] },
    { attrId: 4102, attrName: '颜色', attrValues: ['黑色', '白色', '红色', '蓝色', '灰色'] },
    { attrId: 4103, attrName: '尺码', attrValues: ['38', '39', '40', '41', '42', '43', '44'] },
    { attrId: 4104, attrName: '功能', attrValues: ['跑步', '篮球', '足球', '训练', '休闲'] },
  ],
  // 食品生鲜类产品属性 (ID范围: 50101-59999)
  50101: [
    // 苹果
    { attrId: 5001, attrName: '产地', attrValues: ['山东', '陕西', '新疆', '辽宁'] },
    { attrId: 5002, attrName: '品种', attrValues: ['红富士', '冰糖心', '花牛', '金冠'] },
    { attrId: 5003, attrName: '规格', attrValues: ['80-85mm', '85-90mm', '90mm以上'] },
    { attrId: 5004, attrName: '包装', attrValues: ['礼盒装', '普通装', '散装'] },
  ],
  50301: [
    // 猪肉
    { attrId: 5101, attrName: '产地', attrValues: ['山东', '河南', '四川', '辽宁'] },
    { attrId: 5102, attrName: '部位', attrValues: ['五花肉', '后腿肉', '里脊肉', '排骨'] },
    { attrId: 5103, attrName: '新鲜度', attrValues: ['鲜', '冰鲜', '冷冻'] },
    { attrId: 5104, attrName: '包装规格', attrValues: ['500g/份', '1kg/份', '2kg/份'] },
  ],
}
const defaultAttributes = [
  { attrId: 9001, attrName: '品牌', attrValues: ['品牌A', '品牌B', '品牌C', '品牌D'] },
  { attrId: 9002, attrName: '颜色', attrValues: ['红色', '蓝色', '黑色', '白色'] },
  { attrId: 9003, attrName: '规格', attrValues: ['规格1', '规格2', '规格3', '规格4'] },
  { attrId: 9004, attrName: '材质', attrValues: ['材质A', '材质B', '材质C', '材质D'] },
]
const mock: MockMethod[] = [
  {
    url: '/api/product/attr/value-list',
    method: 'get',
    response: (request: any): any => {
      const { category1Id, category2Id, category3Id } = request.query || {}
      if (
        !category1Id ||
        !category2Id ||
        !category3Id ||
        isNaN(Number(category1Id)) ||
        isNaN(Number(category2Id)) ||
        isNaN(Number(category3Id))
      ) {
        return {
          code: 400,
          data: null,
          message: '参数错误：分类ID必须是有效的数字',
        }
      }
      const category3IdNum = Number(category3Id)

      let attributes: Array<{ attrId: number; attrName: string; attrValues: string[] }>

      if (categoryAttrMap[category3IdNum] && categoryAttrMap[category3IdNum].length > 0) {
        attributes = categoryAttrMap[category3IdNum]
      } else {
        if (category3IdNum >= 10101 && category3IdNum <= 19999) {
          attributes = categoryAttrMap[10101]
        } else if (category3IdNum >= 20101 && category3IdNum <= 29999) {
          attributes = categoryAttrMap[20101]
        } else if (category3IdNum >= 30101 && category3IdNum <= 39999) {
          attributes = categoryAttrMap[30101]
        } else if (category3IdNum >= 40101 && category3IdNum <= 49999) {
          attributes = categoryAttrMap[40101]
        } else if (category3IdNum >= 50101 && category3IdNum <= 59999) {
          attributes = categoryAttrMap[50101] || defaultAttributes
        } else {
          attributes = defaultAttributes
        }
      }

      const attrData = attributes.map((attr) => {
        const attrValueList = attr.attrValues.map((valueName, valueIndex) => ({
          id: attr.attrId * 100 + valueIndex + 1,
          valueName,
          attrId: attr.attrId,
          category3Id: category3IdNum,
        }))
        return {
          id: attr.attrId,
          attrName: attr.attrName,
          categoryId: category3IdNum,
          categoryLevel: 3,
          attrValueList,
        }
      })

      return {
        code: 200,
        data: attrData,
        message: '获取属性值列表成功',
      }
    },
  },
  {
    url: '/api/product/attr/add-update',
    method: 'post',
    response: (request: any): any => {
      const { attrName, attrValueList, categoryId, id, attrId } = request.body || {}
      if (!attrName || !attrValueList || !Array.isArray(attrValueList) || !categoryId) {
        return {
          code: 400,
          data: null,
          message: '参数错误：属性名称、属性值列表和三级分类ID为必填项',
        }
      }
      const categoryExists = category3List.some((item) => item.id === categoryId)
      if (!categoryExists) {
        return {
          code: 404,
          data: null,
          message: `三级分类ID为${categoryId}不存在`,
        }
      }
      const generatedAttrId = id || attrId || Date.now()

      if (!categoryAttrMap[categoryId]) {
        categoryAttrMap[categoryId] = []
      }

      const existingAttrIndex = categoryAttrMap[categoryId].findIndex(
        (attr) => attr.attrName === attrName || attr.attrId === generatedAttrId,
      )

      if (existingAttrIndex >= 0) {
        const existingAttr = categoryAttrMap[categoryId][existingAttrIndex]

        // 针对每个请求的属性值进行处理
        attrValueList.forEach((value: { valueName: string; id?: number }) => {
          // 如果提供了id，说明是更新操作
          if (value.id) {
            // 在实际应用中，这里应该通过id查找并更新特定的属性值
            // 在当前mock结构下，我们通过替换来模拟更新
            // 查找并移除旧值（简化处理）
            const oldValueIndex = existingAttr.attrValues.findIndex(
              () =>
                // 这里简化处理，实际应通过id映射关系查找
                // 在mock环境中，我们假设每个更新操作只替换一个值
                true,
            )

            if (oldValueIndex !== -1) {
              // 移除旧值
              existingAttr.attrValues.splice(oldValueIndex, 1)
            }
            // 添加新值
            if (!existingAttr.attrValues.includes(value.valueName)) {
              existingAttr.attrValues.push(value.valueName)
            }
          } else {
            // 没有提供id，是新增值
            if (!existingAttr.attrValues.includes(value.valueName)) {
              existingAttr.attrValues.push(value.valueName)
            }
          }
        })
      } else {
        const attrValueNames = attrValueList.map((value: { valueName: string }) => value.valueName)
        categoryAttrMap[categoryId].push({
          attrId: generatedAttrId,
          attrName: attrName,
          attrValues: attrValueNames,
        })
      }

      const generatedAttrValues = attrValueList.map(
        (value: { valueName: string; id?: number }, index: number) => ({
          id: value.id || generatedAttrId * 100 + index + 1,
          valueName: value.valueName,
          attrId: generatedAttrId,
          category3Id: categoryId,
        }),
      )

      return {
        code: 200,
        data: generatedAttrValues,
        message: id
          ? `修改三级分类ID为${categoryId}的属性成功`
          : `新增三级分类ID为${categoryId}的属性成功`,
      }
    },
  },
  {
    url: '/api/product/attr/delete(\\d+)',
    method: 'delete',
    response: (request: any): any => {
      // 从URL中提取attrId参数
      const match = request.url?.match(/\/api\/product\/attr\/delete(\d+)/)
      const id = match ? Number(match[1]) : 0

      // 验证参数
      if (!id || isNaN(id)) {
        return {
          code: 400,
          data: null,
          message: '参数错误：属性ID必须是有效的数字',
        }
      }

      // 在categoryAttrMap中查找并删除对应的属性
      let isDeleted = false
      for (const categoryId in categoryAttrMap) {
        const categoryAttrs = categoryAttrMap[categoryId]
        const attrIndex = categoryAttrs.findIndex((attr) => attr.attrId === id)
        if (attrIndex !== -1) {
          // 删除该属性
          categoryAttrs.splice(attrIndex, 1)
          isDeleted = true
          break
        }
      }

      if (isDeleted) {
        return {
          code: 200,
          data: null,
          message: `删除属性ID为${id}的属性成功`,
        }
      } else {
        return {
          code: 404,
          data: null,
          message: `属性ID为${id}的属性不存在`,
        }
      }
    },
  },
  {
    url: '/api/product/attr/value/delete(\\d+)',
    method: 'delete',
    response: (request: any): any => {
      try {
        // 从URL中提取attrValueId参数
        const match = request.url?.match(/\/api\/product\/attr\/value\/delete(\d+)/)
        // 参数存在性和格式验证
        if (!match || match.length < 2) {
          return {
            code: 400,
            data: undefined, // 符合RestfulRes<void>类型定义
            message: '参数错误：缺少有效的属性值ID',
          }
        }
        const id = Number(match[1])
        // 数值有效性验证
        if (isNaN(id) || id <= 0 || !Number.isInteger(id)) {
          return {
            code: 400,
            data: undefined, // 符合RestfulRes<void>类型定义
            message: '参数错误：属性值ID必须是正整数',
          }
        }
        // 在categoryAttrMap中查找并删除对应的属性值
        let isDeleted = false
        let deletedValueName = ''
        let deletedAttrName = ''

        // 根据属性值ID的生成规则(attrId * 100 + index + 1)，遍历查找
        for (const categoryId in categoryAttrMap) {
          if (!Object.prototype.hasOwnProperty.call(categoryAttrMap, categoryId)) continue
          const categoryAttrs = categoryAttrMap[categoryId]
          for (const attr of categoryAttrs) {
            // 优化查找逻辑：先计算可能的attrId范围
            const possibleAttrId = Math.floor(id / 100)
            // 如果当前属性ID不在可能范围内，跳过此属性
            if (Math.abs(attr.attrId - possibleAttrId) > 1) {
              continue
            }
            // 检查属性值ID是否匹配 attrId * 100 + index + 1 的规则
            for (let i = 0; i < attr.attrValues.length; i++) {
              const calculatedId = attr.attrId * 100 + i + 1
              if (calculatedId === id) {
                deletedValueName = attr.attrValues[i]
                deletedAttrName = attr.attrName
                attr.attrValues.splice(i, 1)
                isDeleted = true
                break
              }
            }
            if (isDeleted) break
          }
          if (isDeleted) break
        }

        if (isDeleted) {
          return {
            code: 200,
            data: undefined, // 符合RestfulRes<void>类型定义
            message: `删除属性'${deletedAttrName}'下的属性值'${deletedValueName}'成功`,
          }
        } else {
          return {
            code: 404,
            data: undefined, // 符合RestfulRes<void>类型定义
            message: `属性值ID为${id}的属性值不存在`,
          }
        }
      } catch (error) {
        // 捕获并处理所有异常
        console.error('删除属性值时发生错误:', error)
        return {
          code: 500,
          data: undefined, // 符合RestfulRes<void>类型定义
          message: '服务器内部错误：删除属性值失败',
        }
      }
    },
  },
]

export default mock
