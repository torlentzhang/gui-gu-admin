import type { RestfulRes } from '@/types/restfulApi'
import type { SpuSaleAttr } from '@/types/product/spu'
import type { AttrData } from '@/types/product/attr'
// 定义sku属性id,用于存储属性id和属性值id
export interface skuAttrId {
  attrId: number | string
  attrValueId: number | string
}
// 定义sku属性列表,用于存储属性id和属性值id的组合
export interface skuAttr extends AttrData {
  attrIdAndValueId: string
}
// 定义sku销售属性id,用于存储销售属性id和销售属性值id
export interface skuSaleAttrId {
  SaleAttrId: number | string
  SaleAttrValueId: number | string
}
// 定义sku销售属性列表,用于存储销售属性id和销售属性值id的组合
export interface skuSaleAttr extends SpuSaleAttr {
  SaleAttrIdAndValueId: string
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
  skuAttrIdList?: skuAttrId[]
  skuSaleAttrIdList?: skuSaleAttrId[]
}

// 响应接口定义
export type AddSkuResponse = RestfulRes<skuData> // 添加SKU的响应类型，成功响应数据包含skuData
export type SkuListResponse = RestfulRes<skuData[]> // 获取SKU列表的响应类型，成功响应数据包含skuData列表
