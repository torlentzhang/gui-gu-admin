<script lang="ts" setup>
import useUserStore from '@/store/modules/user' // 引入用户store
import { getDateTime } from '@/utils/time' // 引入时间格式化函数
const userStore = useUserStore()

defineOptions({ name: 'YunHome' })
</script>

<template>
  <el-card>
    <div class="home-content">
      <img :src="userStore.avatar" class="avatar" />
      <div class="title-box">
        <h3 class="title">{{ getDateTime() }}好呀{{ userStore.username }}</h3>
        <p class="sub-title">硅谷甄选运营平台</p>
      </div>
    </div>
  </el-card>
  <SvgIcon icon-name="welcome" width="100%" height="400px" />
</template>

<style scoped>
.home-content {
  display: flex;
  .avatar {
    height: 150px;
    width: 150px;
    border-radius: 50%;
    margin-right: 20px;
  }
  .title-box {
    display: flex;
    flex-direction: column;
    justify-content: center;

    .title {
      font-size: 40px;
    }
    .sub-title {
      margin-top: 10px;
      font-size: 20px;
      font-style: italic;
      color: #606266;
    }
  }
}
</style>
