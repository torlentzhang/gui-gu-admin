<script lang="ts" setup>
import useLayoutSettingStore from '@/store/modules/setting'
import { ref, watch, nextTick } from 'vue'

const settingStore = useLayoutSettingStore()
let isRender = ref(true) // 控制组件是否渲染
// 监听刷新标识
watch(
  () => settingStore.refreshFlag,
  () => {
    isRender.value = false // 销毁当前组件
    // 创建新的组件
    nextTick(() => {
      isRender.value = true
    })
  },
)
defineOptions({ name: 'YunMain' })
</script>

<template>
  <router-view v-slot="{ Component }">
    <transition name="fade">
      <component :is="Component" v-if="isRender" />
    </transition>
  </router-view>
</template>

<style scoped lang="scss">
.fade-enter-from {
  opacity: 0;
  transform: scale(0);
}
.fade-enter-active {
  transition: all 0.5s;
}
.fade-enter-to {
  opacity: 1;
  transform: scale(1);
}
</style>
