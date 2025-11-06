import { defineConfig, loadEnv } from 'vite' // 引入vite
import vue from '@vitejs/plugin-vue' // 引入vue插件
import path from 'path' // node.js的路径模块

import { createSvgIconsPlugin } from 'vite-plugin-svg-icons' // svg图标
import { viteMockServe } from 'vite-plugin-mock' // mock数据
// https://vite.dev/config/

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd())
  if (command === 'serve') {
    // 开发环境配置
    return {
      css: {
        preprocessorOptions: {
          scss: {
            additionalData: `@use "@/styles/variable.scss" as *;`, // 引入全局scss变量
          },
        },
      },
      plugins: [
        vue(),
        // 引入svg图标
        createSvgIconsPlugin({
          iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
          symbolId: 'icon-[dir]-[name]',
        }),
        // 引入mock数据
        viteMockServe({
          mockPath: 'mock', // 指定mock文件目录
          enable: true, // 是否启用
        }),
      ],
      resolve: {
        alias: {
          '@': path.resolve(__dirname, 'src'), // @ -> src
        },
        extensions: ['.js', '.ts', '.vue'], // 引入时省略文件后缀
      },
      server: {
        proxy: {
          '/api': {
            target: env.VITE_SERVE,
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api/, ''),
          },
        },
      },
    }
  } else {
    // 其它环境
    return {
      css: {
        preprocessorOptions: {
          scss: {
            additionalData: `@use "@/styles/variable.scss" as *;`, // 引入全局scss变量
          },
        },
      },
      plugins: [
        vue(),
        // 引入svg图标
        createSvgIconsPlugin({
          iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
          symbolId: 'icon-[dir]-[name]',
        }),
        // 引入mock数据
        viteMockServe({
          mockPath: 'mock', // 指定mock文件目录
          enable: true, // 是否启用
        }),
      ],
      resolve: {
        alias: {
          '@': path.resolve(__dirname, 'src'), // @ -> src
        },
        extensions: ['.js', '.ts', '.vue'], // 引入时省略文件后缀
      },
      server: {
        proxy: {
          '/api': {
            target: env.VITE_SERVE,
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api/, ''),
          },
        },
      },
    }
  }
})
