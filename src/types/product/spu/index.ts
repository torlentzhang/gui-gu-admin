import type { RestfulRes, queryByPageRes, queryByPageReq } from '@/types/restfulApi'
// 商品SPU表单模式
export type SpuFormMode = 'show' | 'add' | 'edit'
// 商品SPU图片
export interface SpuImage {
  id: number
  imageUrl: string
  imageName: string
  spuId: number
}
// 商品SPU海报
export interface SpuPoster {
  id: number
  posterUrl: string
  spuId: number
}
// 商品SPU数据
export interface SpuData {
  category3Id: number
  description: string
  id: number
  spuImageList: SpuImage[]
  spuName: string
  spuPosterList: SpuPoster[]
  tmId: number
}
// 商品SPU基础销售属性
export interface BaseSaleAttr {
  id?: number
  saleAttrName: string
}
// 商品SPU销售属性
export interface SpuSaleAttr extends BaseSaleAttr {
  id?: number
  spuId: number
  saleAttrValueList: SpuSaleAttrValue[]
}
// 商品SPU销售属性值
export interface SpuSaleAttrValue {
  id?: number
  spuId: number
  saleAttrValueName: string
  baseSaleAttrId: number
  isChecked: null
}

// API响应类型定义
export type SpuListResponse = RestfulRes<queryByPageRes<SpuData>> // 商品SPU列表响应
export type SpuSaleAttrResponse = RestfulRes<SpuSaleAttr[]> // 商品SPU销售属性列表响应
export type SpuBaseSaleAttrResponse = RestfulRes<BaseSaleAttr[]> // 商品SPU基础销售属性列表响应

// 商品SPU列表请求参数
export type SpuListRequest = queryByPageReq & { category3Id: number | string }
