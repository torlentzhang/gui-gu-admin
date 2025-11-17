import type { RestfulRes, queryByPageRes, queryByPageReq } from '@/types/restfulApi'
// 商品SPU表单模式
export type FormMode = 'spu' | 'sku' | ''
// 商品SPU图片
export interface SpuImage {
  id?: number
  imageUrl: string
  imageName: string
  spuId: number | string
}
// 商品SPU海报
export interface SpuPoster {
  id: number
  posterUrl: string
  spuId: number | string
}
// 商品SPU数据
export interface SpuData {
  category3Id: number | string
  description: string
  id?: number | string
  spuImageList: SpuImage[]
  spuName: string
  spuPosterList: SpuPoster[]
  tmId: number | string // 对应品牌id
  saleAttrList?: SpuSaleAttr[]
}
// 商品SPU基础销售属性
export interface BaseSaleAttr {
  id?: number | string
  spuId: number | string //对应SpuData.id
  saleAttrName: string
}
// 商品SPU销售属性
export interface SpuSaleAttr extends BaseSaleAttr {
  saleAttrValueList: SpuSaleAttrValue[]
  editFlag?: boolean
  saleAttrValue?: string
}
// 商品SPU销售属性值
export interface SpuSaleAttrValue {
  id?: number
  saleAttrValueName: string
  baseSaleAttrId: number | string
}

// API响应类型定义
export type SpuListResponse = RestfulRes<queryByPageRes<SpuData>> // 商品SPU列表响应
export type SpuSaleAttrResponse = RestfulRes<SpuSaleAttr[]> // 商品SPU销售属性列表响应
export type SpuBaseSaleAttrResponse = RestfulRes<BaseSaleAttr[]> // 商品SPU基础销售属性列表响应
export type AddOrUpdateSpuResponse = RestfulRes<SpuData> // 更新商品SPU响应

// 商品SPU列表请求参数
export type SpuListRequest = queryByPageReq & { category3Id: number | string }
// 更新商品SPU请求参数
export type AddOrUpdateSpuRequest = SpuData
