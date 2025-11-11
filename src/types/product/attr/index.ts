// 一级分类实体类
export interface Category1 {
  id: number
  name: string
}
// 二级分类实体类
export interface Category2 {
  category1Id: number
  id: number
  name: string
}
// 三级分类实体类
export interface Category3 {
  category2Id: number
  id: number
  name: string
}
// 属性实体类
export interface Attr {
  attrName: string
  id: number
  category1Id: number
  category2Id: number
  category3Id: number
  categoryLevel: number
  attrValueList: AttrValue[]
}
// 属性值实体类
export interface AttrValue {
  attrId: number
  id: number
  valueName: string
}
