<script lang="ts" setup>
import useLayoutSettingStore from '@/store/modules/setting' // 引入布局设置store
const settingStore = useLayoutSettingStore() // 获取布局设置store实例
import { useRoute } from 'vue-router'
const $route = useRoute()
// 切换菜单折叠状态
function changeFold() {
  settingStore.changeFold()
}
defineOptions({ name: 'BreadCrumb' })
</script>

<template>
  <el-icon style="margin-right: 10px" @click="changeFold">
    <!-- <Fold /> -->
    <component :is="settingStore.isFold ? 'Fold' : 'Expand'"></component>
  </el-icon>
  <!-- 面包屑 -->
  <el-breadcrumb separator-icon="ArrowRight">
    <el-breadcrumb-item
      v-for="(item, index) in $route.matched"
      :key="index"
      v-show="item.meta.title"
      :to="item.path"
    >
      <span>{{ item.meta.title }}</span>
    </el-breadcrumb-item>
  </el-breadcrumb>
  <!-- 面包屑 -->
</template>

<style scoped></style>
