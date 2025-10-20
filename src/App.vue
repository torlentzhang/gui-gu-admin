<script setup lang="ts">
import { Edit } from '@element-plus/icons-vue'
import YunTest from '@/components/YunTest.vue'
</script>

<template>
  <div>
    <YunTest />
    <h1>我是app</h1>
    <el-button type="primary" :icon="Edit">编辑</el-button>
    <el-button type="success">成功</el-button>
  </div>
</template>

<style scoped></style>
