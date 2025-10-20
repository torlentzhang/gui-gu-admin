<script setup lang="ts">
import { Edit } from '@element-plus/icons-vue'
import SvgIcon from './components/SvgIcon.vue'
</script>

<template>
  <div>
    <h1>我是app</h1>
    <SvgIcon iconName="home"></SvgIcon>
    <el-button type="primary" :icon="Edit">编辑</el-button>
    <el-button type="success">成功</el-button>
  </div>
</template>

<style scoped></style>
