<script lang="ts" setup>
import useLayoutSettingStore from '@/store/modules/setting' // 引入布局设置store
import useUserStore from '@/store/modules/user' // 引入用户store
import { useRoute, useRouter } from 'vue-router'

const $route = useRoute()
const $router = useRouter()
const userStore = useUserStore()
const settingStore = useLayoutSettingStore()
// 刷新按钮点击的回调
const refresh = () => {
  settingStore.changeRefreshFlag()
}
// 全屏按钮点击的回调
const fullScreen = () => {
  let fullScreenFlag = document.fullscreenElement
  if (!fullScreenFlag) {
    document.documentElement.requestFullscreen()
  } else {
    document.exitFullscreen()
  }
}
// 点击退出登录的回调
const exitLogin = () => {
  userStore.userLogout()
  $router.push({ path: '/login', query: { redirect: $route.path } })
}
defineOptions({ name: 'AdminBar' })
</script>

<template>
  <el-button size="small" icon="Refresh" circle @click="refresh"></el-button>
  <el-button size="small" icon="FullScreen" circle @click="fullScreen"></el-button>
  <el-button size="small" icon="Setting" circle></el-button>
  <img :src="userStore.avatar" style="height: 24px; width: 24px; margin: 0 10px" />
  <!-- 下拉菜单 -->
  <el-dropdown>
    <span class="el-dropdown-link">
      {{ userStore.username }}
      <el-icon class="el-icon--right">
        <arrow-down />
      </el-icon>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="exitLogin">退出登录</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
  <!-- 下拉菜单 -->
</template>

<style scoped></style>
