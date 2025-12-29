<script lang="ts" setup>
import { ref, onMounted, useTemplateRef } from 'vue'
import { getMenuList } from '@/api/acl/menu'
import type { MenuDataTree } from '@/types/acl/menu'
import MenuDialog from './components/MenuDialog.vue'

const menuList = ref<MenuDataTree[]>([])
const menuDialogRef = useTemplateRef('menuDialogRef')

/** 获取菜单列表 */
const getMenuListFn = async () => {
  const res = await getMenuList()
  if (res.code === 200) {
    menuList.value = res.data || []
    console.log('menuList', menuList.value)
  }
}

/** 处理添加菜单按钮点击事件 */
const handleAddMenu = () => {
  menuDialogRef.value?.openDialog()
}

/** 处理编辑菜单按钮点击事件 */
const handleEditMenu = () => {
  menuDialogRef.value?.openDialog()
}

onMounted(async () => {
  getMenuListFn()
})

defineOptions({ name: 'YunMenu' })
</script>

<template>
  <el-card style="max-height: 662px; overflow: auto">
    <template #header>
      <span>菜单管理</span>
    </template>
    <el-table :data="menuList" border row-key="id">
      <el-table-column label="菜单名称" prop="name"></el-table-column>
      <el-table-column label="权限值" prop="permissionValue"></el-table-column>
      <el-table-column label="修改时间" prop="updateTime"></el-table-column>
      <el-table-column label="操作">
        <template #default="{ row }">
          <el-button type="primary" :disabled="!row.children" @click="handleAddMenu">
            添加菜单
          </el-button>
          <el-button type="primary" :disabled="row.children" @click="handleEditMenu">
            编辑
          </el-button>
          <el-button type="danger" :disabled="row.children">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
  <MenuDialog ref="menuDialogRef"></MenuDialog>
</template>

<style scoped lang="scss"></style>
