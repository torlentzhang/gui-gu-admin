<script lang="ts" setup>
// 引入子组件
import YunLogo from '@/layout/YunLogo/YunLogo.vue'
import YunMenu from '@/layout/YunMenu/YunMenu.vue'
import YunMain from '@/layout/YunMain/YunMain.vue'
import YunTabbar from '@/layout/YunTabbar/index.vue'
// 引入路由
import { useRouter, useRoute } from 'vue-router'
import useLayoutSettingStore from '@/store/modules/setting'
const settingStore = useLayoutSettingStore()

const $route = useRoute() // 路由实例
const router = useRouter() // 路由器实例
const routes = [...router.options.routes] // 获取路由配置

defineOptions({ name: 'YunLayout' })
</script>

<template>
  <div class="layout-container">
    <!-- 左侧菜单开始 -->
    <div class="layout-left-menu" :class="{ fold: settingStore.isFold ? true : false }">
      <!-- logo -->
      <YunLogo></YunLogo>
      <!-- 滚动条 -->
      <el-scrollbar class="left-menu-scrollbar">
        <!-- 菜单展示 -->
        <el-menu
          :collapse="settingStore.isFold ? true : false"
          background-color="#212f3d"
          text-color="white"
          router
          :default-active="$route.path"
        >
          <YunMenu :routesArray="routes"></YunMenu>
        </el-menu>
      </el-scrollbar>
    </div>
    <!-- 左侧菜单结束 -->

    <!-- 顶部导航开始 -->
    <div class="layout-top-tabbar" :class="{ fold: settingStore.isFold ? true : false }">
      <YunTabbar></YunTabbar>
    </div>
    <!-- 顶部导航结束 -->

    <!-- 内容展示区开始 -->
    <div class="layout-main" :class="{ fold: settingStore.isFold ? true : false }">
      <YunMain></YunMain>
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
    transition: all 0.3s;
    &.fold {
      width: $layout-leftmenu-with-fold;
    }
    .left-menu-scrollbar {
      height: calc(100vh - $logo-container-height);
      .el-menu {
        border: none;
      }
    }
  }
  .layout-top-tabbar {
    position: fixed;
    top: 0;
    left: $layout-leftmenu-with;
    width: calc(100% - $layout-leftmenu-with);
    height: $layout-toptabbar-height;
    background-color: $layout-toptabbar-color;
    transition: all 0.3s;
    &.fold {
      width: calc(100vw - $layout-leftmenu-with-fold);
      left: $layout-leftmenu-with-fold;
    }
  }
  .layout-main {
    position: absolute;
    left: $layout-leftmenu-with;
    top: $layout-toptabbar-height;
    width: calc(100% - $layout-leftmenu-with);
    height: calc(100vh - $layout-toptabbar-height);
    padding: 20px;
    overflow: auto;
    transition: all 0.3s;
    &.fold {
      width: calc(100vw - $layout-leftmenu-with-fold);
      left: $layout-leftmenu-with-fold;
    }
  }
}
</style>
