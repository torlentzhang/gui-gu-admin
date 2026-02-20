<script lang="ts" setup>
// 可接收boolean值isShow控制logo是否显示，默认为true显示logo
const { isShow = true } = defineProps<{ isShow?: boolean }>()
defineOptions({ name: 'YunLogo' })

const title = import.meta.env.VITE_APP_TITLE // 从env中引入项目标题
</script>

<template>
  <div class="logo-container">
    <img v-if="isShow" src="/logo.png" />
    <p>{{ title }}</p>
  </div>
</template>

<style scoped lang="scss">
.logo-container {
  display: flex;
  height: $logo-container-height;
  width: 100%;
  align-items: center;
  padding: 0 10px;
  overflow: hidden;
  img {
    width: 40px;
    height: 40px;
  }
  p {
    color: white;
    font-size: $logo-container-fontsize;
    margin-left: 10px;
  }
}
</style>
