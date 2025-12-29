<script lang="ts" setup>
import { ref } from 'vue'

let isVisible = ref(false)

/** 打开对话框函数 */
const openDialog = () => {
  isVisible.value = true
}

defineExpose({
  openDialog,
})

defineOptions({ name: 'MenuDialog' })
</script>

<template>
  <el-dialog title="添加菜单" width="30%" v-model="isVisible">
    <template #footer>
      <el-button type="primary">确定</el-button>
      <el-button>取消</el-button>
    </template>
  </el-dialog>
</template>

<style scoped></style>
