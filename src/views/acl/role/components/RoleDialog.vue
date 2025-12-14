<script lang="ts" setup>
import { ref, useTemplateRef } from 'vue'
import { ElMessage } from 'element-plus'
import type { ElForm } from 'element-plus'
import type { RoleData } from '@/types'
import { addRole, updateRole } from '@/api/acl/role'

const emit = defineEmits(['success'])

let isVisible = ref(false)
const formData = ref<RoleData>({ roleName: '' })
const ruleFormRef = useTemplateRef<InstanceType<typeof ElForm>>('ruleFormRef')

// 打开对话框函数
const openDialog = (role?: RoleData) => {
  ruleFormRef.value?.clearValidate()
  if (role?.id) {
    Object.assign(formData.value, JSON.parse(JSON.stringify(role)))
    console.log('role', role)
  } else {
    formData.value = { roleName: '' }
  }
  isVisible.value = true
}
// 成功的回调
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
  if (!ruleFormRef.value) return
  await ruleFormRef.value?.validate()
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
// 表单验证规则
const rules = {
  roleName: [{ required: true, trigger: 'blur', message: '请输入角色名称' }],
}
defineExpose({ openDialog })
defineOptions({ name: 'RoleDialog' })
</script>

<template>
  <el-dialog :title="formData.id ? '编辑角色' : '添加角色'" v-model="isVisible">
    <el-form :rules="rules" ref="ruleFormRef" :model="formData">
      <el-form-item prop="roleName">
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
