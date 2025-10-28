/**
 * 获取当前时间段的问候语
 * 根据当前小时数返回对应的中文时间段描述
 * @returns {string} 返回对应的时间段，值包括：'早上' | '上午' | '中午' | '下午' | '晚上'
 */
export const getDateTime = (): string => {
  const hours = new Date().getHours()
  let message = ''
  // 根据当前小时数判断所属时间段
  if (hours < 9) {
    message = '早上'
  } else if (hours < 12) {
    message = '上午'
  } else if (hours < 14) {
    message = '中午'
  } else if (hours < 18) {
    message = '下午'
  } else {
    message = '晚上'
  }
  return message
}
