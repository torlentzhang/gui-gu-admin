<script lang="ts" setup>
import { ref } from 'vue'

// 引入子组件
import ShowSpuFrom from './ShowSpuFrom.vue'
import AddSkuForm from './AddSkuForm.vue'
import EditSpuFrom from './EditSpuFrom.vue'

// 引入类型
import type { Component } from 'vue'

enum Mode {
  Add = 'add',
  Edit = 'edit',
  Show = 'show',
}

let currentComponent = ref<Component>(ShowSpuFrom) // 当前显示的组件
// 创建组件映射对象，键为组件枚举值，值为对应的组件实例
const componentMap: Record<Mode, Component> = {
  [Mode.Add]: AddSkuForm,
  [Mode.Edit]: EditSpuFrom,
  [Mode.Show]: ShowSpuFrom,
}
// 切换组件的回调函数
const handleChangeComponent = (mode: Mode) => {
  // 从映射对象中查找对应组件，如果找不到则使用默认组件ShowSpuFrom
  currentComponent.value = componentMap[mode] || ShowSpuFrom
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
        <el-button type="primary" icon="Plus">添加SPU</el-button>
      </template>
      <keep-alive>
        <component :is="currentComponent" @changeComponent="handleChangeComponent" />
      </keep-alive>
      <template #footer>
        <el-pagination layout="total, sizes, prev, pager, next, ->, jumper" :total="100" :page-sizes="[3, 5, 7]" :background="true" />
      </template>
    </el-card>
  </div>
</template>

<style scoped></style>
