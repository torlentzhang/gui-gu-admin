<script setup lang="ts">
import { reqLogin } from '@/api/user'
import { onMounted } from 'vue'

onMounted(async () => {
  const res = await reqLogin({
    username: 'admin',
    password: '111111',
  })
  console.log('=========', res)
})
</script>

<template>
  <router-view></router-view>
  <div>
    <h1>测试axios</h1>
  </div>
</template>

<style scoped lang="scss">
div {
  h1 {
    color: $color;
  }
}
</style>
