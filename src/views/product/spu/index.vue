<script lang="ts" setup>
import { shallowRef } from 'vue'
// 引入子组件
import ShowSpuFrom from './ShowSpuFrom.vue'
import EditSpuForm from './EditSpuForm.vue'
import AddSkuForm from './AddSkuForm.vue'
import YunPagination from '@/components/YunElement/YunPagination.vue'

// 引入类型
import type { Component } from 'vue'
// 引入SPU表单模式枚举
import { SpuFormMode } from '@/types/product/spu'
// 创建组件映射对象，键为组件枚举值，值为对应的组件实例
const componentMap: Record<SpuFormMode, Component> = {
  [SpuFormMode.ShowSpu]: ShowSpuFrom,
  [SpuFormMode.AddSku]: AddSkuForm,
  [SpuFormMode.EditSpu]: EditSpuForm,
}
let currentComponent = shallowRef<Component>(ShowSpuFrom) // 当前显示的组件

// 切换组件的回调函数
const handleChangeComponent = (mode: SpuFormMode) => {
  // 从映射对象中查找对应组件，如果找不到则使用默认组件ShowSpuFrom
  currentComponent.value = componentMap[mode] || ShowSpuFrom
}
// 点击添加SPU的回调函数
const handleAddSpu = () => {
  handleChangeComponent(SpuFormMode.EditSpu)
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
        <component :is="currentComponent" @changeComponent="handleChangeComponent" />
      </keep-alive>
      <template #footer>
        <!-- <el-pagination layout="total, sizes, prev, pager, next, ->, jumper" :total="100" :page-sizes="[3, 5, 7]" :background="true" /> -->
        <YunPagination :total="100" :page-sizes="[3, 5, 7]" />
      </template>
    </el-card>
  </div>
</template>

<style scoped></style>
