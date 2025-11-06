<script lang="ts" setup>
import { ref } from 'vue'
const currentPage = ref(1)
const pageSize = ref(3)

defineOptions({ name: 'YunTradmack' })
</script>

<template>
  <el-card style="max-width: 100%" shadow="always">
    <!-- 品牌列表标题 -->
    <template #header>
      <div class="card-header">
        <el-button type="primary">添加品牌</el-button>
      </div>
    </template>
    <!-- 品牌列表标题结束 -->

    <!-- 品牌列表表格 -->
    <el-table style="width: 100%" border>
      <el-table-column prop="index" label="序号" width="200px" align="center" />
      <el-table-column prop="name" label="品牌名称" align="center" />
      <el-table-column prop="logo" label="品牌logo" align="center" />
      <el-table-column prop="operation" label="操作" width="200px" align="center" />
    </el-table>
    <!-- 品牌列表表格结束 -->

    <!-- 分页器 -->
    <template #footer>
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[3, 5, 7, 9]"
        size="large"
        :background="true"
        layout="total, sizes, prev, pager,->, next, jumper"
        :total="400"
      />
    </template>
    <!-- 分页器结束 -->
  </el-card>
</template>

<style scoped lang="scss">
.card-header {
  display: flex;
  justify-content: flex-end;
}
</style>
