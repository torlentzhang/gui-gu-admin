<script lang="ts" setup>
import { ref } from 'vue' // 引入 ref 用于响应式数据
import { onMounted } from 'vue' // 引入 onMounted 用于组件挂载时调用

import { reqGetTradmarkList } from '@/api/product/tradmark' // 引入获取品牌列表的 API 函数
import { type trademark } from '@/types/product/tradmark' // 引入品牌类型

const currentPage = ref(1) // 当前页码
const pageSize = ref(3) // 每页显示数量
const total = ref(0) // 品牌总数
const trademarkList = ref<trademark[]>([]) // 品牌列表数据

// 品牌列表数据
const getTradmarkList = async () => {
  const res = await reqGetTradmarkList(currentPage.value, pageSize.value)
  if (res.code === 200) {
    total.value = res.data.total
    trademarkList.value = res.data.records
  }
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
    <el-table style="width: 100%" border :data="trademarkList">
      <el-table-column prop="index" label="序号" width="200px" align="center" type="index" />
      <el-table-column prop="name" label="品牌名称" align="center">
        <template #default="{ row }">
          <h3>{{ row.name }}</h3>
        </template>
      </el-table-column>
      <el-table-column prop="logoUrl" label="品牌logo" align="center">
        <template #default="{ row }">
          <div class="logo-container">
            <img :src="row.logoUrl" alt="加载图片失败" class="brand-logo" />
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="operation" label="操作" width="200px" align="center">
        <template #default="{ row }">
          <el-button type="primary" size="small" icon="Edit">编辑{{ row.name }}</el-button>
          <el-button type="danger" size="small" icon="Delete">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 品牌列表表格结束 -->

    <!-- 分页器 -->
    <template #footer>
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[3, 5, 7]"
        size="large"
        :background="true"
        layout="total, sizes, prev, pager,->, next, jumper"
        :total="total"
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
.logo-container {
  display: flex;
  width: 100%;
  height: 120px;
  justify-content: center;
  align-items: center;
}
</style>
