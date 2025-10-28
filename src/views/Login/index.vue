<script lang="ts" setup>
import { reactive, ref } from 'vue' // 引入响应式API
import { Lock, User } from '@element-plus/icons-vue' // 引入图标
import useUserStore from '@/store/modules/user' // 引入用户store
import { ElNotification } from 'element-plus' // 引入通知组件
import { useRouter } from 'vue-router' // 引入路由
import { getDateTime } from '@/utils/time'

defineOptions({
  name: 'YunLogin',
})
const useStore = useUserStore() // 获取用户store实例
const $router = useRouter() // 获取路由实例
const loginForm = reactive({ username: '', password: '' }) // 登录表单数据
let isLoading = ref(false) // 登录加载状态标识

/**
 * 处理用户登录操作
 * 调用用户store中的登录方法验证用户凭据，并在成功时跳转到主页，失败时显示错误提示
 */
const login = async (): Promise<void> => {
  isLoading.value = true // 显示加载状态
  try {
    await useStore.userLogin(loginForm)
    $router.push('/home') // 跳转到主页
    ElNotification({
      type: 'success',
      message: '登录成功',
      title: `Hi，${getDateTime()}好`,
    })
    isLoading.value = false // 隐藏加载状态
  } catch (error) {
    isLoading.value = false // 隐藏加载状态
    ElNotification({
      type: 'error',
      message: (error as Error).message,
    })
  }
}
getDateTime()
</script>

<template>
  <div class="login-container">
    <el-row>
      <el-col :span="12" :xs="0"></el-col>
      <!-- 登录表单开始 -->
      <el-col :span="12" :xs="24">
        <el-form class="login-form">
          <h1>Hello</h1>
          <h2>欢迎来到硅谷甄选</h2>
          <el-form-item>
            <el-input :prefix-icon="User" v-model="loginForm.username"></el-input>
          </el-form-item>
          <el-form-item>
            <el-input :prefix-icon="Lock" type="password" v-model="loginForm.password" show-password></el-input>
          </el-form-item>
          <el-form-item>
            <el-button :loading="isLoading" class="login-btn" type="primary" size="default" @click="login">登录</el-button>
          </el-form-item>
        </el-form>
      </el-col>
      <!-- 登录表单结束 -->
    </el-row>
  </div>
</template>

<style scoped lang="scss">
.login-container {
  width: 100%;
  height: 100vh;
  background: url('@/assets/images/background.jpg') no-repeat;
  background-size: cover;

  .login-form {
    position: relative;
    width: 75%;
    top: 35vh;
    background: url('@/assets/images/login_form.png');
    background-size: cover;
    padding: 40px;

    h1 {
      color: white;
    }

    h2 {
      color: white;
      margin: 20px 0;
    }

    .login-btn {
      width: 100%;
    }
  }
}
</style>
