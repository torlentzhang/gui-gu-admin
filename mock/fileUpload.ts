export default [
  // 模拟logo图片上传接口
  {
    url: '/api/file/upload/image',
    method: 'post',
    response: () => {
      // 生成随机的图片ID，用于生成唯一的图片URL
      const randomId = Math.floor(Math.random() * 1000000)
      // 返回模拟的上传成功响应，包含一个随机生成的图片URL
      return {
        code: 200,
        data: {
          message: 'ok',
          logoUrl: `https://picsum.photos/seed/logo${randomId}/200/200`,
        },
        message: '上传成功',
      }
    },
  },
]
