<script lang="ts" setup>
import { shallowRef, watchEffect, onMounted, watch, ref } from 'vue'
// 引入仓库
import { useSpuStore } from '@/store/modules/spu'
import { useCategoryStore } from '@/store/modules/category'
// 引入子组件
import ShowSpuFrom from './ShowSpuFrom.vue'
import EditSpuForm from './EditSpuForm.vue'
import AddSkuForm from './AddSkuForm.vue'
import YunPagination from '@/components/YunElement/YunPagination.vue'
// 引入类型
import type { Component } from 'vue'

const spuStore = useSpuStore()
const categoryStore = useCategoryStore()
const pageParams = ref({
  pageNum: 1,
  pageSize: 3,
  category3Id: categoryStore.category3Id,
})

let currentComponent = shallowRef<Component>(ShowSpuFrom)

onMounted(() => {
  spuStore.getSpuList(pageParams.value)
})
watch(
  () => categoryStore.category3Id,
  (newVal) => {
    if (newVal) {
      spuStore.getSpuList({
        pageNum: pageParams.value.pageNum,
        pageSize: pageParams.value.pageSize,
        category3Id: newVal,
      })
    }
  },
)
// 监听当前页改变
watch(
  () => pageParams.value.pageNum,
  () => {
    spuStore.getSpuList(pageParams.value)
  },
)
// 监听当前页记录数大小改变
watch(
  () => pageParams.value.pageSize,
  () => {
    spuStore.getSpuList(pageParams.value)
  },
)

// 监听spuFormMode变化，根据模式切换组件
watchEffect(() => {
  switch (spuStore.spuFormMode) {
    case 'show':
      currentComponent.value = ShowSpuFrom
      break
    case 'edit':
      currentComponent.value = EditSpuForm
      break
    case 'add':
      currentComponent.value = AddSkuForm
      break
    default:
      currentComponent.value = ShowSpuFrom
      break
  }
})

// 点击添加SPU的回调函数
const handleAddSpu = () => {
  spuStore.spuFormMode = 'edit'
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
        <el-button type="primary" icon="Plus" @click="handleAddSpu">添加SPU</el-button>
      </template>
      <keep-alive>
        <component :is="currentComponent" />
      </keep-alive>
      <template #footer>
        <YunPagination v-model:current-page="pageParams.pageNum" v-model:page-size="pageParams.pageSize" :total="spuStore.total" />
      </template>
    </el-card>
  </div>
</template>

<style scoped></style>
