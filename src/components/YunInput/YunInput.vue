<script lang="ts" setup>
import { ElInput } from 'element-plus'
import { useTemplateRef } from 'vue'

const inputRef = useTemplateRef<InstanceType<typeof ElInput>>('inputRef')
const sayHello = () => {
  console.log('hello')
}

defineExpose({
  ...inputRef.value,
  // 自定义内容在这里暴露
  sayHello,
})

defineOptions({ name: 'YunInput' })
</script>

<template>
  <ElInput v-bind="$attrs" ref="inputRef">
    <template v-for="(_, slotName) in $slots" #[slotName]></template>
  </ElInput>
</template>

<style scoped></style>
