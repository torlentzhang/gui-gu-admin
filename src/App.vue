<script setup lang="ts">
import request from './utils/request'
import { onMounted } from 'vue'

onMounted(async () => {
  const res = await request({
    url: '/user/login',
    method: 'post',
    data: {
      username: 'admin',
      password: '111111',
    },
  })
  console.log('=========', res)
})
</script>

<template>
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
