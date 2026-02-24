<script lang="ts" setup>
import useLayoutSettingStore from '@/store/modules/setting' // 引入布局设置store
import useUserStore from '@/store/modules/user' // 引入用户store
import { ref } from 'vue'

import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const $route = useRoute()
const $router = useRouter()
const userStore = useUserStore()
const settingStore = useLayoutSettingStore()

const color = ref('rgba(255, 69, 0, 0.68)')
const dark = ref(false)
const predefineColors = ref([
  '#ff4500',
  '#ff8c00',
  '#ffd700',
  '#90ee90',
  '#00ced1',
  '#1e90ff',
  '#c71585',
  'rgba(255, 69, 0, 0.68)',
  'rgb(255, 120, 0)',
  'hsv(51, 100, 98)',
  'hsva(120, 40, 94, 0.5)',
  'hsl(181, 100%, 37%)',
  'hsla(209, 100%, 56%, 0.73)',
  '#c7158577',
])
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
const exitLogin = async () => {
  try {
    const message = await userStore.userLogout()
    ElMessage.success(message || '退出登录成功')
  } catch (error) {
    // 即使出错也跳转到登录页
    ElMessage((error as Error).message || '退出过程出现异常，但已安全退出')
  } finally {
    // 总是跳转到登录页
    $router.push({ path: '/login', query: { redirect: $route.path } })
  }
}
// 切换暗黑模式的回调
const changeThemeMode = () => {
  const html = document.documentElement
  if (dark.value) {
    html.classList.add('dark')
  } else {
    html.classList.remove('dark')
  }
}
/** 设置主题颜色 */
const setColor = () => {
  const html = document.documentElement
  console.log('111', html.style)
  html.style.setProperty('--el-color-primary', color.value)
}
defineOptions({ name: 'AdminBar' })
</script>

<template>
  <el-button size="small" icon="Refresh" circle @click="refresh"></el-button>
  <el-button size="small" icon="FullScreen" circle @click="fullScreen"></el-button>
  <el-popover placement="top-start" :width="200" trigger="hover">
    <el-form>
      <el-form-item label="主题颜色">
        <el-color-picker
          @change="setColor"
          v-model="color"
          show-alpha
          :predefine="predefineColors"
        />
      </el-form-item>
      <el-form-item label="暗黑模式">
        <el-switch
          v-model="dark"
          @change="changeThemeMode"
          active-icon="moon"
          inactive-icon="sunny"
          :inline-prompt="true"
        />
      </el-form-item>
    </el-form>
    <template #reference>
      <el-button size="small" icon="Setting" circle></el-button>
    </template>
  </el-popover>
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
