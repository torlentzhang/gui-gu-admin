<script lang="ts" setup>
import useUserStore from '@/store/modules/user'
import { onMounted } from 'vue'

const userStore = useUserStore()

onMounted(() => {
  userStore.userInfo()
})
defineOptions({ name: 'YunHome' })
</script>

<template>
  <div class="home">我是二级路由home</div>
</template>

<style scoped></style>
