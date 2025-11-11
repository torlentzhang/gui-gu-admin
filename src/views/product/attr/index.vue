<script lang="ts" setup>
import { useCategoryStore } from '@/store/modules/category'

const categoryStore = useCategoryStore() // 引入分类模块的Pinia store

defineOptions({ name: 'YunAttr' })
</script>

<template>
  <div class="attr-container">
    <YunCategory></YunCategory>
    <el-card style="margin: 10px 0">
      <el-button type="primary" :disabled="!categoryStore.category3Id">添加属性</el-button>
      <el-table border style="margin: 10px 0">
        <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
        <el-table-column label="属性名称" align="center" width="200px"></el-table-column>
        <el-table-column label="属性值" align="center"></el-table-column>
        <el-table-column label="操作" align="center" width="200px"></el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped lang="scss"></style>
