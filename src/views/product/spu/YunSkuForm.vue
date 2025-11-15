<script lang="ts" setup>
import { useSpuStore } from '@/store/modules/spu'

const spuStore = useSpuStore()
// 点击取消的回调函数
const handleCancel = () => {
  spuStore.spuFormMode = ''
}

defineOptions({ name: 'AddSkuForm' })
</script>

<template>
  <div>
    <el-button type="primary" @click="handleCancel">取消</el-button>
  </div>
</template>

<style scoped></style>
