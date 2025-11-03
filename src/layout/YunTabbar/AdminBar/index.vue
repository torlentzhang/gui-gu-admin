<script lang="ts" setup>
import useLayoutSettingStore from '@/store/modules/setting'

const settingStore = useLayoutSettingStore()
// 刷新页面
function refresh() {
  settingStore.changeRefreshFlag()
}
defineOptions({ name: 'AdminBar' })
</script>

<template>
  <el-button size="small" icon="Refresh" circle @click="refresh"></el-button>
  <el-button size="small" icon="FullScreen" circle></el-button>
  <el-button size="small" icon="Setting" circle></el-button>
  <img src="/logo.png" style="height: 24px; width: 24px; margin: 0 10px" />
  <!-- 下拉菜单 -->
  <el-dropdown>
    <span class="el-dropdown-link">
      admin
      <el-icon class="el-icon--right">
        <arrow-down />
      </el-icon>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item>退出登录</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
  <!-- 下拉菜单 -->
</template>

<style scoped></style>
