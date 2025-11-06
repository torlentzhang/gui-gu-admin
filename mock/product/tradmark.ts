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

  return brandNames.slice(0, 35).map((name, index) => ({
    id: index + 1,
    name: name,
    logoUrl: `https://picsum.photos/seed/brand${index + 1}/200/200`,
  }))
}

// 创建品牌列表
const trademarkList = createTrademarkList()

export default [
  // 获取品牌列表接口
  {
    url: '/api/product/trademark/getList',
    method: 'get',
    response: ({ query }: { query: { page: number; limit: number } }) => {
      const { page, limit } = query

      // 计算分页数据
      const startIndex = (page - 1) * limit
      const endIndex = startIndex + limit
      const paginatedData = trademarkList.slice(startIndex, endIndex)

      // 返回符合接口定义的响应数据
      return {
        code: 200,
        data: {
          message: '获取品牌列表成功',
          trademarkList: paginatedData,
        },
        message: 'success',
      }
    },
  },
]
