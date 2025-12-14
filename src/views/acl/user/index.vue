<script lang="ts" setup>
import { reactive, ref, watch, useTemplateRef, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
// 引入api
import {
  getUserList,
  getUserData,
  addUser,
  updateUser,
  deleteUser,
  deleteUserList,
} from '@/api/acl/userList'
import { getRoleList, getRoleById, assignRoleByUserId } from '@/api/acl/role'
// 引入类型
import type { UserData, RoleData, DeleteUserListReq } from '@/types'
import type { FormInstance, FormItemRule, CheckboxValueType } from 'element-plus'
// 引入自定义组件
import YunPagination from '@/components/YunElement/YunPagination.vue'

// 分页查询参数
const pageParams = reactive({
  pageNum: 1,
  pageSize: 3,
})
const idEdit = ref(false) // 控制状态编辑和新增
const keyWord = ref('') // 搜索参数
const userList = ref<UserData[]>([]) // 用户列表
const roleList = ref<RoleData[]>([]) // 角色列表
const userData = ref<UserData>({
  name: '',
  username: '',
  password: '',
})
const ElFormRef = useTemplateRef<FormInstance>('ElFormRef')
let total = ref(0) // 总记录数
let isShowDrawer = ref(false)
let isShowRoleDrawer = ref(false)
const checkAll = ref(false)
const isIndeterminate = ref(false)
const checkedUser = ref<UserData[]>([])
const checkedRoles = ref<number[]>([])

// 获取用户列表函数
const getUserListData = async () => {
  const params = { ...pageParams, userName: keyWord.value?.trim() || '' }
  const res = await getUserList(params)
  if (res.code === 200) {
    total.value = res.data.total
    userList.value = res.data.records
  }
}
// 获取角色列表函数
const getRoleListData = async () => {
  const res = await getRoleList()
  if (res.code === 200) {
    roleList.value = res.data
  }
}
// 获取用户详情的函数
const getUserDetail = async (id: number) => {
  const res = await getUserData(id)
  if (res.code === 200) {
    Object.assign(userData.value, res.data)
  }
}
// 点击搜索的回调
const getUserBySearch = async () => {
  getUserListData()
}
// 点击重置的回调
const reset = () => {
  keyWord.value = ''
  pageParams.pageNum = 1
  pageParams.pageSize = 3
  getUserListData()
}
// 选择用户的回调函数
const handleSelectUser = (val: UserData[]) => {
  checkedUser.value = val
}
// 点击添加用户的回调
const handleAddUser = () => {
  // 重置表单校验
  ElFormRef.value?.clearValidate()
  idEdit.value = false
  userData.value = {
    name: '',
    username: '',
    password: '',
  }
  isShowDrawer.value = true
}
// 批量删除用户的回调函数
const handleDeleteUserList = async () => {
  const userIdList = checkedUser.value.map((item) => item.id as number)
  const res = await deleteUserList({ userIdList } as DeleteUserListReq)
  if (res.code === 200) {
    ElMessage.success('删除用户成功')
    getUserListData()
  } else {
    ElMessage.error('删除用户失败')
  }
}
// 点击角色的回调
const handleEditRole = async (row: UserData) => {
  isShowRoleDrawer.value = true
  Object.assign(userData.value, row)
  const res = await getRoleById(row.id as number)
  if (res.code === 200) {
    checkedRoles.value = res.data.map((item) => item.id as number)
  }
}
// 点击编辑用户的回调
const handleEditUser = async (row: UserData) => {
  // 重置表单校验
  ElFormRef.value?.clearValidate()
  idEdit.value = true
  isShowDrawer.value = true
  getUserDetail(row.id as number)
}
// 点击删除用户的回调
const handleDeleteUser = async (row: UserData) => {
  const res = await deleteUser(row.id as number)
  if (res.code === 200) {
    ElMessage.success('删除用户成功')
    getUserListData()
  }
}
// 点击确认的回调
const handleConfirm = async () => {
  // 校验表单
  await ElFormRef.value?.validate()
  // 添加用户
  if (!idEdit.value) {
    const res = await addUser(userData.value)
    if (res.code === 200) {
      isShowDrawer.value = false
      getUserListData()
      ElMessage.success('添加用户成功')
    }
  }
  // 编辑用户信息
  else {
    const res = await updateUser(userData.value)
    console.log('res', res)
    if (res.code === 200) {
      isShowDrawer.value = false
      getUserListData()
      ElMessage.success('更新用户成功')
    }
  }
}

// 校验的回调函数
const usernameValidator: FormItemRule['validator'] = (_rule, value: string, callback) => {
  if (value.trim().length > 4) {
    callback()
  } else {
    callback(new Error('用户名长度不能小于5个字符'))
  }
}
const passwordValidator: FormItemRule['validator'] = (_rule, value: string, callback) => {
  if (value.trim().length > 4) {
    callback()
  } else {
    callback(new Error('用户密码长度不能小于5个字符'))
  }
}
// 表单校验的规则对象
const rules = {
  name: [{ required: true, trigger: 'blur' }],
  username: [{ required: true, trigger: 'blur', validator: usernameValidator }],
  password: [{ required: true, trigger: 'blur', validator: passwordValidator }],
}

// 全选是否勾选的回调
const handleCheckAllChange = (val: CheckboxValueType) => {
  checkedRoles.value = val ? roleList.value.map((item) => item.id as number) : []
  isIndeterminate.value = false
}
// 选中的角色变化的回调
const handleCheckedRolesChange = (value: CheckboxValueType[]) => {
  const checkedCount = value.length
  checkAll.value = checkedCount === roleList.value.length
  isIndeterminate.value = checkedCount > 0 && checkedCount < roleList.value.length
}
// 点击角色确认的回调
const handleRoleConfirm = async () => {
  // 调用添加角色接口
  const res = await assignRoleByUserId(userData.value.id as number, { rolesId: checkedRoles.value })
  if (res.code === 200) {
    ElMessage.success('添加角色成功')
    getUserListData()
  } else {
    ElMessage.error(res.message || '添加角色失败')
  }
  isShowRoleDrawer.value = false
}
onMounted(() => {
  getRoleListData()
})
// 监听分页参数变化
watch(
  () => pageParams,
  () => {
    getUserListData()
  },
  { immediate: true, deep: true },
)

defineOptions({ name: 'YunUser' })
</script>

<template>
  <div>
    <el-card style="height: 80px">
      <el-form :inline="true" class="search-form">
        <el-form-item label="用户名">
          <el-input placeholder="请输入用户名" v-model="keyWord"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getUserBySearch">搜索</el-button>
          <el-button type="primary" @click="reset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card style="margin-top: 20px">
      <el-button type="primary" @click="handleAddUser">添加用户</el-button>
      <el-button type="danger" @click="handleDeleteUserList">批量删除</el-button>
      <!-- 用户信息table -->
      <el-table
        border
        style="margin-top: 10px"
        :data="userList"
        @selection-change="handleSelectUser"
      >
        <el-table-column type="selection" align="center"></el-table-column>
        <el-table-column label="序号" type="index" align="center"></el-table-column>
        <el-table-column label="id" align="center" prop="id"></el-table-column>
        <el-table-column label="姓名" align="center" prop="name"></el-table-column>
        <el-table-column label="用户名" align="center" prop="username"></el-table-column>
        <el-table-column label="用户角色" align="center">
          <template #default="{ row }">
            <el-tag
              v-for="item in row.roleNames"
              :key="item"
              size="small"
              style="margin-right: 5px"
            >
              {{ item }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="创建时间" align="center" prop="createTime"></el-table-column>
        <el-table-column label="更新时间" align="center" prop="updateTime"></el-table-column>
        <el-table-column label="操作" align="center" width="200px">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="handleEditRole(row)">角色</el-button>
            <el-button type="primary" size="small" @click="handleEditUser(row)">编辑</el-button>
            <el-popconfirm :title="`确认删除用户${row.name}吗？`" @confirm="handleDeleteUser(row)">
              <template #reference>
                <el-button type="danger" size="small">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <!-- 用户信息table end -->
      <template #footer>
        <YunPagination
          v-model:current-page="pageParams.pageNum"
          v-model:page-size="pageParams.pageSize"
          :total="total"
        ></YunPagination>
      </template>
    </el-card>
    <el-drawer v-model="isShowDrawer">
      <template #title>
        <span v-if="!idEdit">添加用户</span>
        <span v-else>编辑用户</span>
      </template>
      <template #default>
        <el-form label-width="80px" :model="userData" :rules="rules" ref="ElFormRef">
          <el-form-item label="姓名" prop="name">
            <el-input placeholder="请输入姓名" v-model="userData.name"></el-input>
          </el-form-item>
          <el-form-item label="用户名" prop="username">
            <el-input placeholder="请输入用户名" v-model="userData.username"></el-input>
          </el-form-item>
          <el-form-item label="用户密码" prop="password">
            <el-input placeholder="请输入用户密码" v-model="userData.password"></el-input>
          </el-form-item>
        </el-form>
      </template>
      <template #footer>
        <el-button type="default" @click="isShowDrawer = false">取消</el-button>
        <el-button type="primary" @click="handleConfirm">确定</el-button>
      </template>
    </el-drawer>
    <el-drawer v-model="isShowRoleDrawer">
      <template #title>
        <span>用户角色</span>
      </template>
      <template #default>
        <el-form>
          <el-form-item label="用户名:">
            <el-input v-model="userData.username" :disabled="true"></el-input>
          </el-form-item>
          <el-form-item>
            <el-checkbox
              v-model="checkAll"
              :indeterminate="isIndeterminate"
              @change="handleCheckAllChange"
            >
              Check all
            </el-checkbox>
            <el-checkbox-group v-model="checkedRoles" @change="handleCheckedRolesChange">
              <el-checkbox v-for="role in roleList" :label="role.id" :key="role.id">
                {{ role.roleName }}
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>
        </el-form>
      </template>
      <template #footer>
        <el-button type="default" @click="isShowRoleDrawer = false">取消</el-button>
        <el-button type="primary" @click="handleRoleConfirm">确定</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<style scoped>
.search-form {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
