<script lang="ts" setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import type { RoleData } from '@/types'
import { addRole, updateRole } from '@/api/acl/role'

const emit = defineEmits(['success'])

let isVisible = ref(false)
const formData = ref<RoleData>({ roleName: '' })

// 打开对话框函数
const openDialog = (role?: RoleData) => {
  if (role?.id) {
    Object.assign(formData.value, JSON.parse(JSON.stringify(role)))
    console.log('role', role)
  } else {
    formData.value = { roleName: '' }
  }
  isVisible.value = true
}
const successCallback = () => {
  if (formData.value.id) {
    ElMessage.success('更新角色成功')
  } else {
    ElMessage.success('添加角色成功')
  }
  isVisible.value = false
  emit('success')
}
// 点击确认的回调
const confirm = async () => {
  if (formData.value.id) {
    const res = await updateRole(formData.value)
    if (res.code === 200) {
      successCallback()
    } else {
      ElMessage.success('更新角色失败')
    }
  } else {
    const res = await addRole(formData.value)
    if (res.code === 200) {
      successCallback()
    } else {
      ElMessage.success('添加角色失败')
    }
  }
}
// 点击取消的回调
const cancel = () => {
  isVisible.value = false
}
defineExpose({ openDialog })
defineOptions({ name: 'RoleDialog' })
</script>

<template>
  <el-dialog title="添加角色" v-model="isVisible">
    <el-form>
      <el-form-item>
        <el-input placeholder="请输入角色名称" v-model="formData.roleName"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button type="primary" @click="confirm">确定</el-button>
      <el-button @click="cancel">取消</el-button>
    </template>
  </el-dialog>
</template>

<style scoped></style>
