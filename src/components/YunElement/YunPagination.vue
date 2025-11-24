<script lang="ts" setup>
import { ElPagination, type PaginationProps } from 'element-plus' // 引入 Element Plus 分页组件
import { useTemplateRef } from 'vue' // 引入 Vue 模板引用函数

// 分页组件属性定义
const props = withDefaults(defineProps<Partial<PaginationProps>>(), {
  layout: 'total, sizes, prev, pager, next, ->, jumper',
  background: true,
  pageSizes: () => [3, 5, 7],
})

// 分页组件实例引用
const paginationRef = useTemplateRef<InstanceType<typeof ElPagination>>('paginationRef')

// 分页组件暴露方法定义
defineExpose({
  elPagination: () => paginationRef.value, // 暴露 Element Plus 分页组件实例
  // 自定义内容在这里暴露
})
defineOptions({ name: 'YunPagination' })
</script>

<template>
  <ElPagination
    v-bind="{ ...props, ...$attrs }"
    ref="paginationRef"
    :layout="layout"
    :background="background"
    :page-sizes="pageSizes"
  >
    <template v-for="(_, slotName) in $slots" #[slotName]></template>
  </ElPagination>
</template>

<style scoped></style>
