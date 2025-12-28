<script lang="ts" setup>
import YunPagination from '@/components/YunElement/YunPagination.vue'
import RoleDrawer from './components/RoleDrawer.vue'
import AddRoleDialog from './components/RoleDialog.vue'

import { reactive, ref, watch, useTemplateRef } from 'vue'
import { getRoleListByPage, deleteRole } from '@/api/acl/role'
import type { RoleData } from '@/types'
import { ElMessage } from 'element-plus'

const roleDrawerRef = useTemplateRef('roleDrawerRef')
const keyWord = ref('')
const total = ref(0)
const pageParams = reactive({
  pageNum: 1,
  pageSize: 3,
})
const roleList = ref<RoleData[]>([])
const roleDialogRef = useTemplateRef('roleDialogRef')

// 分页查询角色列表函数
const getRoleList = async () => {
  const res = await getRoleListByPage(pageParams)
  if (res.code === 200) {
    total.value = res.data.total
    roleList.value = res.data.records
  }
}
// 添加角色回调
const addRole = () => {
  roleDialogRef.value?.openDialog()
}
// 编辑角色回调
const updateRole = (role: RoleData) => {
  roleDialogRef.value?.openDialog(role)
}
// 删除角色回调
const handleDelete = async (id: number) => {
  const res = await deleteRole(id)
  if (res.code === 200) {
    ElMessage({
      type: 'success',
      message: '删除成功',
    })
    getRoleList()
  }
}
// 对话框成功的回调
const handleSuccess = () => {
  getRoleList()
}
// 分配权限回调
const assignPermission = (role: RoleData) => {
  roleDrawerRef.value?.openDrawer(role.id!)
}
// 监听分页参数变化
watch(
  () => pageParams,
  () => {
    getRoleList()
  },
  { immediate: true, deep: true },
)

defineOptions({ name: 'YunRole' })
</script>

<template>
  <div>
    <el-card style="height: 80px">
      <el-form :inline="true" class="role-search-form">
        <el-form-item label="角色名称">
          <el-input placeholder="请输入角色名称" v-model="keyWord"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary">搜索</el-button>
          <el-button type="primary">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card style="margin-top: 20px">
      <el-button type="primary" @click="addRole">添加角色</el-button>
      <el-button type="danger">批量删除</el-button>
      <el-table style="margin-top: 10px" border :data="roleList">
        <el-table-column label="序号" type="index" width="80" align="center"></el-table-column>
        <el-table-column label="角色id" prop="id" align="center" width="80"></el-table-column>
        <el-table-column
          label="角色名称"
          prop="roleName"
          align="center"
          width="120"
        ></el-table-column>
        <el-table-column label="创建时间" prop="createTime" align="center"></el-table-column>
        <el-table-column label="修改时间" prop="updateTime" align="center"></el-table-column>
        <el-table-column label="操作" align="center">
          <template #default="{ row }">
            <el-button type="primary" @click="assignPermission(row)">分配权限</el-button>
            <el-button type="primary" @click="updateRole(row)">编辑</el-button>
            <el-popconfirm
              :title="`确认删除角色${row.roleName}吗？`"
              @confirm="handleDelete(row.id)"
            >
              <template #reference>
                <el-button type="primary">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <YunPagination
          v-model:current-page="pageParams.pageNum"
          v-model:page-size="pageParams.pageSize"
          :total="total"
        ></YunPagination>
      </template>
    </el-card>
    <AddRoleDialog ref="roleDialogRef" @success="handleSuccess"></AddRoleDialog>
    <RoleDrawer ref="roleDrawerRef"></RoleDrawer>
  </div>
</template>

<style scoped>
.role-search-form {
  display: flex;
  justify-content: space-between;
}
</style>
