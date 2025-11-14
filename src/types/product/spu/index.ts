import type { RestfulRes, queryByPageRes, queryByPageReq } from '@/types/restfulApi'
// 商品SPU表单模式
export enum SpuFormMode {
  ShowSpu = 'show',
  AddSku = 'add',
  EditSpu = 'edit',
}
// 商品SPU图片
export interface SpuImage {
  id: number
  imageUrl: string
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

// API响应类型定义
export type SpuListResponse = RestfulRes<queryByPageRes<SpuData>> // 商品SPU列表响应

// 商品SPU列表请求参数
export type SpuListRequest = queryByPageReq & { category3Id: number | string }
