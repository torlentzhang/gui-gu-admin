<script lang="ts" setup>
import { ref } from 'vue' // 引入 ref 用于响应式数据
import { onMounted } from 'vue' // 引入 onMounted 用于组件挂载时调用

import { reqGetTradmarkList } from '@/api/product/tradmark' // 引入获取品牌列表的 API 函数

const currentPage = ref(1)
const pageSize = ref(3)
// 品牌列表数据
const getTradmarkList = async () => {
  const res = await reqGetTradmarkList(currentPage.value, pageSize.value)
  console.log('品牌列表数据', res)
}

// 组件挂载时调用获取品牌列表
onMounted(() => {
  getTradmarkList()
})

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
        :total="10"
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
