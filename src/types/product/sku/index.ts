import type { RestfulRes } from '@/types/restfulApi'
interface skuAttrList {
  attrId: number | string
  attrValueId: number | string
}
interface skuSaleAttrList {
  spuSaleAttrId: number | string
  spuSaleAttrValueId: number | string
}

// 定义sku数据
export interface skuData {
  id?: number | string
  category3Id: number | string
  spuId: number | string
  tmId: number | string
  skuName: string
  price: number
  weight: number
  description: string
  skuImgUrl: string
  skuAttrList?: skuAttrList[]
  skuSaleAttrList?: skuSaleAttrList[]
}
// 响应接口定义
export type AddSkuResponse = RestfulRes<skuData> // 成功响应数据包含skuData
