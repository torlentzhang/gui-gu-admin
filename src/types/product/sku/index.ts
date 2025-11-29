import type { RestfulRes, queryByPageRes, queryByPageReq } from '@/types/restfulApi'
import type { SpuSaleAttr } from '@/types/product/spu'
import type { AttrData } from '@/types/product/attr'
export enum SkuSaleStatus {
  ON_SALE = 1,
  OFF_SALE,
}
// 定义sku属性id,用于存储属性id和属性值id
export interface SkuAttrId {
  attrId: number | string
  attrValueId: number | string
}
// 定义sku属性列表,用于存储属性id和属性值id的组合
export interface SkuAttr extends AttrData {
  attrIdAndValueId: string
}
// 定义sku销售属性id,用于存储销售属性id和销售属性值id
export interface SkuSaleAttrId {
  SaleAttrId: number | string
  SaleAttrValueId: number | string
}
// 定义sku销售属性列表,用于存储销售属性id和销售属性值id的组合
export interface SkuSaleAttr extends SpuSaleAttr {
  SaleAttrIdAndValueId: string
}

// 定义sku数据
export interface SkuData {
  id?: number | string
  category3Id: number | string
  spuId: number | string
  tmId: number | string
  skuName: string
  price: number
  weight: number
  skuSaleStatus: SkuSaleStatus
  description: string
  skuImgUrl: string
  skuAttrIdList?: SkuAttrId[]
  skuSaleAttrIdList?: SkuSaleAttrId[]
  skuAttrList?: SkuAttr[]
  skuSaleAttrList?: SkuSaleAttr[]
}

// 响应接口定义
export type AddSkuResponse = RestfulRes<SkuData> // 添加SKU的响应类型，成功响应数据包含SkuData
export type SkuListResponse = RestfulRes<SkuData[]> // 获取SKU列表的响应类型，成功响应数据包含SkuData列表
export type SkuListByPageResponse = RestfulRes<queryByPageRes<SkuData>> // 获取分页SKU列表的响应类型，成功响应数据包含SkuData列表
export type ShowSkuListByPageReq = queryByPageReq // 获取分页SKU列表的请求类型，包含分页参数,响应数据包含SkuData列表
export type OnSaleReq = RestfulRes<SkuSaleStatus> // 上架sku的响应类型，成功响应数据包含SkuSaleStatus
export type OffSaleReq = RestfulRes<SkuSaleStatus> // 下架sku的响应类型，成功响应数据包含SkuSaleStatus
export type SkuDataResponse = RestfulRes<SkuData> // 获取SKU数据的响应类型，成功响应数据包含SkuData
export type DeleteSkuResponse = RestfulRes<void> // 删除SKU的响应类型，成功响应数据为空
