<script lang="ts" setup>
import { shallowRef, watchEffect, onMounted, watch, ref } from 'vue'
// 引入仓库
import { useSpuStore } from '@/store/modules/spu'
import { useCategoryStore } from '@/store/modules/category'
// 引入子组件
import YunSpuForm from './YunSpuForm.vue'
import YunSkuForm from './YunSkuForm.vue'
import YunPagination from '@/components/YunElement/YunPagination.vue'
// 引入类型
import type { Component } from 'vue'
import type { SpuData } from '@/types/product/spu'

const spuStore = useSpuStore()
const categoryStore = useCategoryStore()
const pageParams = ref({
  pageNum: 1,
  pageSize: 3,
  category3Id: categoryStore.category3Id,
})

let currentComponent = shallowRef<Component>()

onMounted(() => {
  spuStore.getSpuList(pageParams.value)
})
// 监听分页参数改变
watch(
  () => [categoryStore.category3Id, pageParams.value.pageNum, pageParams.value.pageSize],
  (newVal) => {
    if (newVal) {
      pageParams.value.category3Id = categoryStore.category3Id
      spuStore.getSpuList(pageParams.value)
    }
  },
)

// 监听spuFormMode变化，根据模式切换组件
watchEffect(() => {
  switch (spuStore.spuFormMode) {
    case 'spu':
      currentComponent.value = YunSpuForm
      break
    case 'sku':
      currentComponent.value = YunSkuForm
      break
  }
})

// 点击添加SPU的回调函数
const handleAddSpu = () => {
  spuStore.spuFormMode = 'spu'
}
// 点击添加SKU的回调函数
const handleAdd = () => {
  spuStore.spuFormMode = 'sku'
}
// 点击编辑SPU的回调函数
const handleEdit = (row: SpuData) => {
  spuStore.spuFormMode = 'spu'
  console.log('编辑SPU', row)
}
// 点击查看SKU列表的回调函数
const handleSkuList = () => {
  console.log('查看SKU列表')
}
// 点击删除SPU的回调函数
const handleDelete = () => {
  console.log('删除SPU')
}

defineOptions({ name: 'YunSPU' })
</script>

<template>
  <div class="spu-container">
    <!-- 分类 -->
    <YunCategory />
    <!-- SPU卡片 -->
    <el-card style="margin: 10px 0">
      <template #header>
        <el-button :disabled="!categoryStore.category3Id" type="primary" icon="Plus" @click="handleAddSpu">添加SPU</el-button>
      </template>
      <el-table border :data="spuStore.spuList" v-show="!spuStore.spuFormMode">
        <el-table-column width="100px" prop="spuName" label="序号" type="index" align="center" />
        <el-table-column label="SPU名称" align="center" prop="spuName" />
        <el-table-column label="SPU描述" align="center" prop="description" show-overflow-tooltip />
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button type="success" @click="handleAdd">添加</el-button>
            <el-button type="primary" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button type="info" @click="handleSkuList">SKU列表</el-button>
            <el-button type="danger" @click="handleDelete">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <keep-alive>
        <component :is="currentComponent" v-show="spuStore.spuFormMode" />
      </keep-alive>
      <template #footer>
        <YunPagination v-model:current-page="pageParams.pageNum" v-model:page-size="pageParams.pageSize" :total="spuStore.total" />
      </template>
    </el-card>
  </div>
</template>

<style scoped></style>
