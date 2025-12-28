<script lang="ts" setup>
import { ref, useTemplateRef } from 'vue'
import type { PermissionDataTree } from '@/types'
import { getPermissionDataTree, setPermission } from '@/api/acl/permission'
import { ElMessage, ElTree } from 'element-plus'

const drawer = ref(false)
const defaultProps = {
  children: 'children',
  label: 'name',
}
const data = ref<PermissionDataTree[]>([])
const selectedPermissionIds = ref<number[]>([])
const treeRef = useTemplateRef<typeof ElTree>('treeRef')
let currentRoleId = ref(0)
// 递归过滤选中的权限函数
const filterCheckedPermissions = (nodes: PermissionDataTree[]) => {
  nodes.forEach((item: PermissionDataTree) => {
    if (item.select && !item.children) {
      selectedPermissionIds.value.push(item.id!)
    }
    if (item.children && item.children.length > 0) {
      filterCheckedPermissions(item.children)
    }
  })
}
/** 打开抽屉的回调 */
const openDrawer = async (roleId: number) => {
  currentRoleId.value = roleId
  selectedPermissionIds.value = []
  drawer.value = true
  const res = await getPermissionDataTree(currentRoleId.value)
  if (res.code === 200) {
    data.value = res.data
    filterCheckedPermissions(data.value)
  }
}
/** 复选框改变的回调 */
const handleCheckChange = () => {
  selectedPermissionIds.value = treeRef.value?.getCheckedKeys() || []
  console.log('selectedPermissionIds', selectedPermissionIds.value)
}
/** 点击确认的回调 */
const handleSubmit = async () => {
  const res = await setPermission({
    roleId: currentRoleId.value,
    permissionIds: selectedPermissionIds.value,
  })
  console.log('selectedPermissionNames', selectedPermissionIds.value)
  if (res.code === 200) {
    ElMessage.success('权限分配成功')
    drawer.value = false
  } else {
    ElMessage.error('权限分配失败')
  }
}

defineExpose({ openDrawer })
defineOptions({ name: 'RoleDrawer' })
</script>

<template>
  <div>
    <el-drawer v-model="drawer" title="分配权限" class="permission-drawer">
      <ElTree
        ref="treeRef"
        style="max-width: 500px"
        :data="data"
        show-checkbox
        node-key="id"
        :props="defaultProps"
        :default-checked-keys="selectedPermissionIds"
        :default-expand-all="true"
        @check="handleCheckChange"
      />
      <template #footer>
        <el-button type="primary" @click="drawer = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<style scoped>
:deep(.permission-drawer) {
  margin-bottom: 0;
  .el-drawer__header {
    margin-bottom: 0;
  }
}
</style>
