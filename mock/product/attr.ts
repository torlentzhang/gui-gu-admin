/* eslint-disable @typescript-eslint/no-explicit-any */
import { MockMethod } from 'vite-plugin-mock'
const category1List = [
  { id: 1, name: '手机数码' },
  { id: 2, name: '电脑办公' },
  { id: 3, name: '家用电器' },
  { id: 4, name: '服装鞋帽' },
  { id: 5, name: '食品生鲜' },
  { id: 6, name: '运动户外' },
  { id: 7, name: '家居家装' },
  { id: 8, name: '美妆个护' },
]
const category2List = [
  // 手机数码下的二级分类
  { id: 101, name: '手机', category2Id: 101 },
  { id: 102, name: '耳机音箱', category2Id: 102 },
  { id: 103, name: '智能手表', category2Id: 103 },
  { id: 104, name: '相机摄像', category2Id: 104 },
  // 电脑办公下的二级分类
  { id: 201, name: '笔记本电脑', category2Id: 201 },
  { id: 202, name: '台式机', category2Id: 202 },
  { id: 203, name: '办公设备', category2Id: 203 },
  { id: 204, name: '外设配件', category2Id: 204 },
  // 家用电器下的二级分类
  { id: 301, name: '冰箱', category2Id: 301 },
  { id: 302, name: '空调', category2Id: 302 },
  { id: 303, name: '洗衣机', category2Id: 303 },
  { id: 304, name: '电视', category2Id: 304 },
  // 服装鞋帽下的二级分类
  { id: 401, name: '男装', category2Id: 401 },
  { id: 402, name: '女装', category2Id: 402 },
  { id: 403, name: '鞋靴', category2Id: 403 },
  { id: 404, name: '箱包', category2Id: 404 },
  // 食品生鲜下的二级分类
  { id: 501, name: '水果', category2Id: 501 },
  { id: 502, name: '蔬菜', category2Id: 502 },
  { id: 503, name: '肉禽蛋', category2Id: 503 },
  { id: 504, name: '海鲜水产', category2Id: 504 },
  // 运动户外下的二级分类
  { id: 601, name: '跑步装备', category2Id: 601 },
  { id: 602, name: '健身器材', category2Id: 602 },
  { id: 603, name: '户外用品', category2Id: 603 },
  { id: 604, name: '球类运动', category2Id: 604 },
  // //家居下的二级分类
  { id: 701, name: '家具', category2Id: 701 },
  { id: 702, name: '厨具', category2Id: 702 },
  { id: 703, name: '床上用品', category2Id: 703 },
  { id: 704, name: '家居饰品', category2Id: 704 },
  // 美妆个护下的二级分类
  { id: 801, name: '面部护理', category2Id: 801 },
  { id: 802, name: '彩妆', category2Id: 802 },
  { id: 803, name: '香水香氛', category2Id: 803 },
  { id: 804, name: '个人清洁', category2Id: 804 },
]
const category3List = [
  // 手机下的三级分类
  { id: 10101, name: '智能手机', category2Id: 10101, category3Id: 10101 },
  { id: 10102, name: '功能机', category2Id: 10102, category3Id: 10102 },
  { id: 10103, name: '老年机', category2Id: 10103, category3Id: 10103 },
  { id: 10104, name: '游戏手机', category2Id: 10104, category3Id: 10104 },
  // 耳机音箱下的三级分类
  { id: 10201, name: '蓝牙耳机', category2Id: 10201, category3Id: 10201 },
  { id: 10202, name: '有线耳机', category2Id: 10202, category3Id: 10202 },
  { id: 10203, name: '智能音箱', category2Id: 10203, category3Id: 10203 },
  // 智能手表下的三级分类
  { id: 10301, name: '运动手表', category2Id: 10301, category3Id: 10301 },
  { id: 10302, name: '儿童手表', category2Id: 10302, category3Id: 10302 },
  { id: 10303, name: '老人手表', category2Id: 10303, category3Id: 10303 },
  // 相机摄像下的三级分类
  { id: 10401, name: '数码相机', category2Id: 10401, category3Id: 10401 },
  { id: 10402, name: '单反相机', category2Id: 10402, category3Id: 10402 },
  { id: 10403, name: '摄像机', category2Id: 10403, category3Id: 10403 },
  // 笔记本电脑下的三级分类
  { id: 20101, name: '轻薄本', category2Id: 20101, category3Id: 20101 },
  { id: 20102, name: '游戏本', category2Id: 20102, category3Id: 20102 },
  { id: 20103, name: '商务本', category2Id: 20103, category3Id: 20103 },
  // 台式机下的三级分类
  { id: 20201, name: '品牌整机', category2Id: 20201, category3Id: 20201 },
  { id: 20202, name: 'DIY装机', category2Id: 20202, category3Id: 20202 },
  { id: 20203, name: '一体机', category2Id: 20203, category3Id: 20203 },
  // 办公设备下的三级分类
  { id: 20301, name: '打印机', category2Id: 20301, category3Id: 20301 },
  { id: 20302, name: '投影仪', category2Id: 20302, category3Id: 20302 },
  { id: 20303, name: '扫描仪', category2Id: 20303, category3Id: 20303 },
  // 外设配件下的三级分类
  { id: 20401, name: '键盘', category2Id: 20401, category3Id: 20401 },
  { id: 20402, name: '鼠标', category2Id: 20402, category3Id: 20402 },
  { id: 20403, name: '显示器', category2Id: 20403, category3Id: 20403 },
  // 冰箱下的三级分类
  { id: 30101, name: '对开门冰箱', category2Id: 30101, category3Id: 30101 },
  { id: 30102, name: '双门冰箱', category2Id: 30102, category3Id: 30102 },
  { id: 30103, name: '三门冰箱', category2Id: 30103, category3Id: 30103 },
  // 空调下的三级分类
  { id: 30201, name: '挂式空调', category2Id: 30201, category3Id: 30201 },
  { id: 30202, name: '柜式空调', category2Id: 30202, category3Id: 30202 },
  { id: 30203, name: '中央空调', category2Id: 30203, category3Id: 30203 },
  // 洗衣机下的三级分类
  { id: 30301, name: '滚筒洗衣机', category2Id: 30301, category3Id: 30301 },
  { id: 30302, name: '波轮洗衣机', category2Id: 30302, category3Id: 30302 },
  { id: 30303, name: '洗烘一体机', category2Id: 30303, category3Id: 30303 },
  // 电视下的三级分类
  { id: 30401, name: '智能电视', category2Id: 30401, category3Id: 30401 },
  { id: 30402, name: '4K电视', category2Id: 30402, category3Id: 30402 },
  { id: 30403, name: '曲面电视', category2Id: 30403, category3Id: 30403 },
  // 男装下的三级分类
  { id: 40101, name: 'T恤', category2Id: 40101, category3Id: 40101 },
  { id: 40102, name: '衬衫', category2Id: 40102, category3Id: 40102 },
  { id: 40103, name: '牛仔裤', category2Id: 40103, category3Id: 40103 },
  // 女装下的三级分类
  { id: 40201, name: '连衣裙', category2Id: 40201, category3Id: 40201 },
  { id: 40202, name: '上衣', category2Id: 40202, category3Id: 40202 },
  { id: 40203, name: '裙子', category2Id: 40203, category3Id: 40203 },
  // 鞋靴下的三级分类
  { id: 40301, name: '运动鞋', category2Id: 40301, category3Id: 40301 },
  { id: 40302, name: '皮鞋', category2Id: 40302, category3Id: 40302 },
  { id: 40303, name: '靴子', category2Id: 40303, category3Id: 40303 },
  // 箱包下的三级分类
  { id: 40401, name: '背包', category2Id: 40401, category3Id: 40401 },
  { id: 40402, name: '钱包', category2Id: 40402, category3Id: 40402 },
  { id: 40403, name: '手提包', category2Id: 40403, category3Id: 40403 },
  // 水果下的三级分类
  { id: 50101, name: '苹果', category2Id: 50101, category3Id: 50101 },
  { id: 50102, name: '香蕉', category2Id: 50102, category3Id: 50102 },
  { id: 50103, name: '橙子', category2Id: 50103, category3Id: 50103 },
  // 蔬菜下的三级分类
  { id: 50201, name: '叶菜类', category2Id: 50201, category3Id: 50201 },
  { id: 50202, name: '根茎类', category2Id: 50202, category3Id: 50202 },
  { id: 50203, name: '瓜类', category2Id: 50203, category3Id: 50203 },
  // 肉禽蛋下的三级分类
  { id: 50301, name: '猪肉', category2Id: 50301, category3Id: 50301 },
  { id: 50302, name: '牛肉', category2Id: 50302, category3Id: 50302 },
  { id: 50303, name: '鸡蛋', category2Id: 50303, category3Id: 50303 },
  // 海鲜水产下的三级分类
  { id: 50401, name: '鱼类', category2Id: 50401, category3Id: 50401 },
  { id: 50402, name: '虾类', category2Id: 50402, category3Id: 50402 },
  { id: 50403, name: '贝类', category2Id: 50403, category3Id: 50403 },
  // 跑步装备下的三级分类
  { id: 60101, name: '跑鞋', category2Id: 60101, category3Id: 60101 },
  { id: 60102, name: '跑步服', category2Id: 60102, category3Id: 60102 },
  { id: 60103, name: '运动手表', category2Id: 60103, category3Id: 60103 },
  // 健身器材下的三级分类
  { id: 60201, name: '哑铃', category2Id: 60201, category3Id: 60201 },
  { id: 60202, name: '跑步机', category2Id: 60202, category3Id: 60202 },
  { id: 60203, name: '健身车', category2Id: 60203, category3Id: 60203 },
  // 户外用品下的三级分类
  { id: 60301, name: '帐篷', category2Id: 60301, category3Id: 60301 },
  { id: 60302, name: '登山鞋', category2Id: 60302, category3Id: 60302 },
  { id: 60303, name: '背包', category2Id: 60303, category3Id: 60303 },
  // 球类运动下的三级分类
  { id: 60401, name: '篮球', category2Id: 60401, category3Id: 60401 },
  { id: 60402, name: '足球', category2Id: 60402, category3Id: 60402 },
  { id: 60403, name: '羽毛球', category2Id: 60403, category3Id: 60403 },
  // 家具下的三级分类
  { id: 70101, name: '沙发', category2Id: 70101, category3Id: 70101 },
  { id: 70102, name: '床', category2Id: 70102, category3Id: 70102 },
  { id: 70103, name: '餐桌', category2Id: 70103, category3Id: 70103 },
  // 厨具下的三级分类
  { id: 70201, name: '锅具', category2Id: 70201, category3Id: 70201 },
  { id: 70202, name: '刀具', category2Id: 70202, category3Id: 70202 },
  { id: 70203, name: '餐具', category2Id: 70203, category3Id: 70203 },
  // 床上用品下的三级分类
  { id: 70301, name: '被子', category2Id: 70301, category3Id: 70301 },
  { id: 70302, name: '枕头', category2Id: 70302, category3Id: 70302 },
  { id: 70303, name: '床单', category2Id: 70303, category3Id: 70303 },
  // 家居饰品下的三级分类
  { id: 70401, name: '装饰画', category2Id: 70401, category3Id: 70401 },
  { id: 70402, name: '花瓶', category2Id: 70402, category3Id: 70402 },
  { id: 70403, name: '灯具', category2Id: 70403, category3Id: 70403 },
  // 面部护理下的三级分类
  { id: 80101, name: '洁面产品', category2Id: 80101, category3Id: 80101 },
  { id: 80102, name: '面霜', category2Id: 80102, category3Id: 80102 },
  { id: 80103, name: '精华液', category2Id: 80103, category3Id: 80103 },
  // 彩妆下的三级分类
  { id: 80201, name: '粉底', category2Id: 80201, category3Id: 80201 },
  { id: 80202, name: '口红', category2Id: 80202, category3Id: 80202 },
  { id: 80203, name: '眼影', category2Id: 80203, category3Id: 80203 },
  // 香水香氛下的三级分类
  { id: 80301, name: '男士香水', category2Id: 80301, category3Id: 80301 },
  { id: 80302, name: '女士香水', category2Id: 80302, category3Id: 80302 },
  { id: 80303, name: '香氛蜡烛', category2Id: 80303, category3Id: 80303 },
  // 个人清洁下的三级分类
  { id: 80401, name: '洗发水', category2Id: 80401, category3Id: 80401 },
  { id: 80402, name: '沐浴露', category2Id: 80402, category3Id: 80402 },
  { id: 80403, name: '牙膏', category2Id: 80403, category3Id: 80403 },
]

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
    { attrId: 1002, attrName: '型号', attrValues: ['iPhone 15', 'Mate 60', '小米14', 'Reno 12', 'X100 Pro'] },
    { attrId: 1003, attrName: '颜色', attrValues: ['暗夜紫', '曜金黑', '星耀白', '碧海青', '樱花粉'] },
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
    url: '/api/product/attr/category1',
    method: 'get',
    response: (): any => {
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
      const match = request.url?.match(/\/api\/product\/attr\/category2(\d+)/)
      const category1Id = match ? Number(match[1]) : 0

      if (!category1Id || isNaN(category1Id)) {
        return {
          code: 400,
          data: null,
          message: '参数错误：一级分类ID必须是有效的数字',
        }
      }

      const category1Exists = category1List.some((item) => item.id === category1Id)
      if (!category1Exists) {
        return {
          code: 404,
          data: null,
          message: `一级分类ID为${category1Id}不存在`,
        }
      }

      let filteredCategory2: typeof category2List = []

      if (category1Id === 1) {
        filteredCategory2 = category2List.filter((item) => item.id >= 101 && item.id <= 199)
      } else if (category1Id === 2) {
        filteredCategory2 = category2List.filter((item) => item.id >= 201 && item.id <= 299)
      } else if (category1Id === 3) {
        filteredCategory2 = category2List.filter((item) => item.id >= 301 && item.id <= 399)
      } else if (category1Id === 4) {
        filteredCategory2 = category2List.filter((item) => item.id >= 401 && item.id <= 499)
      } else if (category1Id === 5) {
        filteredCategory2 = category2List.filter((item) => item.id >= 501 && item.id <= 599)
      } else if (category1Id === 6) {
        filteredCategory2 = category2List.filter((item) => item.id >= 601 && item.id <= 699)
      } else if (category1Id === 7) {
        filteredCategory2 = category2List.filter((item) => item.id >= 701 && item.id <= 799)
      } else if (category1Id === 8) {
        filteredCategory2 = category2List.filter((item) => item.id >= 801 && item.id <= 899)
      }

      const result = filteredCategory2.map((item) => ({
        id: item.id,
        name: item.name,
        category2Id: item.category2Id,
      }))

      return {
        code: 200,
        data: result,
        message: `获取一级分类ID为${category1Id}的二级分类列表成功`,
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

      // 根据二级分类ID过滤三级分类
      // 使用ID范围来关联二级分类和三级分类
      let filteredCategory3: typeof category3List = []

      // 为每个二级分类分配对应的三级分类
      // 生成对应的ID范围（例如：二级分类101对应三级分类10101-10199）
      const minId = category2Id * 100
      const maxId = minId + 99
      filteredCategory3 = category3List.filter((item) => item.id >= minId && item.id <= maxId)

      // 确保返回的三级分类数据结构符合类型定义
      const result = filteredCategory3.map((item) => ({
        id: item.id,
        name: item.name,
        category2Id: item.category2Id,
        category3Id: item.category3Id,
      }))

      // 模拟正常返回情况
      return {
        code: 200,
        data: result,
        message: `获取二级分类ID为${category2Id}的三级分类列表成功`,
      }
    },
  },
  {
    url: '/api/product/attr/value-list',
    method: 'get',
    response: (request: any): any => {
      const { category1Id, category2Id, category3Id } = request.query || {}
      if (!category1Id || !category2Id || !category3Id || isNaN(Number(category1Id)) || isNaN(Number(category2Id)) || isNaN(Number(category3Id))) {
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

      const existingAttrIndex = categoryAttrMap[categoryId].findIndex((attr) => attr.attrName === attrName || attr.attrId === generatedAttrId)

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

      const generatedAttrValues = attrValueList.map((value: { valueName: string; id?: number }, index: number) => ({
        id: value.id || generatedAttrId * 100 + index + 1,
        valueName: value.valueName,
        attrId: generatedAttrId,
        category3Id: categoryId,
      }))

      return {
        code: 200,
        data: generatedAttrValues,
        message: id ? `修改三级分类ID为${categoryId}的属性成功` : `新增三级分类ID为${categoryId}的属性成功`,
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
