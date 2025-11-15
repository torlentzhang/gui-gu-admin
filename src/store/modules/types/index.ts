// 定义小仓库state的类型
import type { Category1, Category2 } from '@/types/product/attr'
import type { SpuData, FormMode } from '@/types/product/spu'

export interface UserState {
  token: string | null // token
  avatar: string // 用户头像
  username: string // 用户名
}

export interface SettingStore {
  isFold: boolean // 菜单折叠状态
  refreshFlag: boolean // 页面刷新标识
}

export interface CategoryStore {
  category1Id: number | string // 当前选中的一级分类ID
  category1List: Category1[] // 一级分类列表
  category2Id: number | string // 当前选中的二级分类ID
  category2List: Category2[] // 二级分类列表
  category3Id: number | string // 当前选中的三级分类ID
  category3List: Category2[] // 三级分类列表
}
export interface SpuStore {
  formMode: FormMode // SPU表单模式
  spuList: SpuData[] // SPU列表
  total: number // 总记录数
  spuData: SpuData // 当前选中的SPU数据
}
