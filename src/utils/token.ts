/**
 * 设置本地存储中的 TOKEN 值
 * @param token 要存储的令牌字符串
 */
export const SET_TOKEN = (token: string): void => {
  localStorage.setItem('TOKEN', token)
}
/**
 * 从本地存储中获取 TOKEN 值
 * @returns 返回存储的令牌字符串，如果不存在则返回 null
 */
export const GET_TOKEN = (): string | null => {
  return localStorage.getItem('TOKEN')
}
/**
 * 从本地存储中删除 TOKEN 值
 */
export const DELETE_TOKEN = (): void => {
  localStorage.removeItem('TOKEN')
}
