<script lang="ts" setup>
// 引入子组件
import BreadCrumb from '@/layout/YunTabbar/BreadCrumb/index.vue'
import AdminBar from '@/layout/YunTabbar/AdminBar/index.vue'
defineOptions({ name: 'YunTabbar' })
</script>

<template>
  <div class="yun-tabbar-container">
    <div class="yun-tabbar-left">
      <BreadCrumb></BreadCrumb>
    </div>
    <div class="yun-tabbar-right">
      <AdminBar></AdminBar>
    </div>
  </div>
</template>

<style scoped lang="scss">
.yun-tabbar-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  .yun-tabbar-left {
    display: flex;
    align-items: center;
    margin-left: 20px;
  }
  .yun-tabbar-right {
    display: flex;
    align-items: center;
  }
}
</style>
