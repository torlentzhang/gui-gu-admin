// 定义小仓库state的类型
export interface UserState {
  token: string | null // token
  avatar: string // 用户头像
  username: string // 用户名
}

export interface SettingStore {
  isFold: boolean // 菜单折叠状态
  refreshFlag: boolean // 页面刷新标识
}
