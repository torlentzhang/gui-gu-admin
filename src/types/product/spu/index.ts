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
  createTime: string
  description: string
  id: number
  spuImageList: SpuImage[]
  spuName: string
  spuPosterList: SpuPoster[]
  tmId: number
  updateTime: string
}
