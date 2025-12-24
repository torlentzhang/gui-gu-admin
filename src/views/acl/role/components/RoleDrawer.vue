<script lang="ts" setup>
import { ref } from 'vue'
import type { PermissionDataTree } from '@/types'
import { getPermissionDataTree } from '@/api/acl/permission'

const drawer = ref(false)
const defaultProps = {
  children: 'children',
  label: 'name',
}
const data = ref<PermissionDataTree[]>([])
const selectedPermissionNames = ref<number[]>([])
// 递归过滤选中的权限
const filterCheckedPermissions = (nodes: PermissionDataTree[]) => {
  nodes.forEach((item: PermissionDataTree) => {
    if (item.select && !item.children) {
      selectedPermissionNames.value.push(item.id!)
    }
    if (item.children && item.children.length > 0) {
      filterCheckedPermissions(item.children)
    }
  })
}
// 打开抽屉的函数
const openDrawer = async (roleId: number) => {
  selectedPermissionNames.value = []
  drawer.value = true
  const res = await getPermissionDataTree(roleId)
  if (res.code === 200) {
    data.value = res.data
    filterCheckedPermissions(data.value)
  }
}
defineExpose({ openDrawer })
defineOptions({ name: 'RoleDrawer' })
</script>

<template>
  <div>
    <el-drawer v-model="drawer" title="I am the title">
      <el-tree
        style="max-width: 600px"
        :data="data"
        show-checkbox
        node-key="id"
        :props="defaultProps"
        :default-checked-keys="selectedPermissionNames"
        :default-expand-all="true"
      />
    </el-drawer>
  </div>
</template>

<style scoped></style>
