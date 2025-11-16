<script lang="ts" setup>
import { ElPagination, type PaginationProps } from 'element-plus'
import { useTemplateRef } from 'vue'

const props = withDefaults(defineProps<Partial<PaginationProps>>(), {
  layout: 'total, sizes, prev, pager, next, ->, jumper',
  background: true,
  pageSizes: () => [3, 5, 7],
})
const paginationRef = useTemplateRef<InstanceType<typeof ElPagination>>('paginationRef')

defineExpose({
  elPagination: () => paginationRef.value,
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
