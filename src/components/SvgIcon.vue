<script lang="ts" setup>
import { computed } from 'vue'
// 接收父组件传递的参数
const {
  iconName,
  iconColor = 'black',
  iconSize = '20px',
} = defineProps<{
  iconName: string // 图标名称(必填)
  iconColor?: string // 图标颜色(默认黑色)
  iconSize?: string // 图标大小(默认20px)
}>()
defineOptions({ name: 'SvgIcon' })
// 计算属性拼接前缀获取图标名称
const Icon = computed(() => {
  return `#icon-${iconName}`
})
</script>

<template>
  <svg :width="iconSize" :height="iconSize">
    <use :xlink:href="Icon" :fill="iconColor"></use>
  </svg>
</template>

<style scoped></style>
