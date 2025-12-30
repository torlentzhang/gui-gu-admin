<script lang="ts" setup>
import { computed, ref } from 'vue'
import type { MenuDataTree } from '@/types'
import { permissionTypeLabels, PermissionType } from '@/types'
import { addMenu, updateMenu } from '@/api/acl/menu'
import { ElMessage } from 'element-plus'

const emit = defineEmits(['addSuccess', 'updateSuccess'])

let isVisible = ref(false)
let editFlag = false
const formData = ref<MenuDataTree>({
  name: '',
  type: '',
})
/** 权限类型列表,枚举值为value */
const permissionTypeList = computed(() => {
  return Object.values(PermissionType)
    .filter((item) => {
      return typeof item === 'number'
    })
    .map((value) => ({
      label: permissionTypeLabels[value],
      value: value,
    }))
})

/** 打开对话框函数 */
const openDialog = (menu?: MenuDataTree) => {
  if (menu) {
    Object.assign(formData.value, JSON.parse(JSON.stringify(menu)))
    editFlag = true
  } else {
    formData.value = {
      name: '',
      type: '',
    }
    editFlag = false
  }
  isVisible.value = true
}
/** 确认回调函数 */
const confirmCallback = async () => {
  const res = editFlag ? await updateMenu(formData.value) : await addMenu(formData.value)
  if (res.code === 200) {
    ElMessage.success(editFlag ? '更新菜单成功' : '添加菜单成功')
    if (editFlag) {
      emit('updateSuccess', res.data)
    } else {
      emit('addSuccess', res.data)
    }
    isVisible.value = false
  } else {
    ElMessage.error(editFlag ? '更新菜单失败' : '添加菜单失败')
  }
}
/** 取消回调函数 */
const cancelCallback = () => {
  isVisible.value = false
}

defineExpose({
  openDialog,
})

defineOptions({ name: 'MenuDialog' })
</script>

<template>
  <el-dialog title="添加菜单" width="30%" v-model="isVisible">
    <el-form>
      <el-form-item label="菜单名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入菜单名称"></el-input>
      </el-form-item>
      <el-form-item label="权限类型" prop="type">
        <el-radio-group v-model="formData.type">
          <el-radio v-for="item in permissionTypeList" :label="item.value" :key="item.value">
            {{ item.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button type="primary" @click="confirmCallback">确定</el-button>
      <el-button @click="cancelCallback">取消</el-button>
    </template>
  </el-dialog>
</template>

<style scoped></style>
