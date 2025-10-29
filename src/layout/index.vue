<script lang="ts" setup>
import YunLogo from '@/components/Logo.vue'
defineOptions({
  name: 'YunLayout',
})
</script>

<template>
  <div class="layout-container">
    <!-- 左侧菜单开始 -->
    <div class="layout-left-menu">
      <YunLogo></YunLogo>
    </div>
    <!-- 左侧菜单结束 -->

    <!-- 顶部导航开始 -->
    <div class="layout-top-tabbar"></div>
    <!-- 顶部导航结束 -->

    <!-- 内容展示区开始 -->
    <div class="layout-main">
      <p style="height: 10000px; background-color: azure">111</p>
    </div>
    <!-- 内容展示区结束 -->
  </div>
</template>

<style scoped lang="scss">
.layout-container {
  height: 100vh;
  width: 100%;
  .layout-left-menu {
    width: $layout-leftmenu-with;
    height: 100vh;
    background-color: $layout-leftmenu-color;
  }
  .layout-top-tabbar {
    position: fixed;
    top: 0;
    left: $layout-leftmenu-with;
    width: calc(100% - $layout-leftmenu-with);
    height: $layout-toptabbar-height;
    background-color: $layout-toptabbar-color;
  }
  .layout-main {
    position: absolute;
    left: $layout-leftmenu-with;
    top: $layout-toptabbar-height;
    width: calc(100% - $layout-leftmenu-with);
    height: calc(100vh - $layout-toptabbar-height);
    background-color: #f4d03f;
    padding: 20px;
    overflow: auto;
  }
}
</style>
