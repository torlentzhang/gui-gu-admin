<script lang="ts" setup>
import { reactive, ref, watch, useTemplateRef } from 'vue'
import { ElMessage } from 'element-plus'
// 引入api
import { getUserList, getUserData, addUser, updateUser } from '@/api/acl/userList'
// 引入类型
import type { UserData } from '@/types'
import type { FormInstance, FormItemRule, CheckboxValueType } from 'element-plus'
// 引入自定义组件
import YunPagination from '@/components/YunElement/YunPagination.vue'

// 分页查询参数
const pageParams = reactive({
  pageNum: 1,
  pageSize: 3,
})
const idEdit = ref(false) // 控制状态编辑和新增
const searchParams = ref('')
const userList = ref<UserData[]>([]) // 用户列表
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

// 获取用户列表函数
const getUserListData = async () => {
  const res = await getUserList(pageParams)
  if (res.code === 200) {
    total.value = res.data.total
    userList.value = res.data.records
  }
}
// 获取用户详情的函数
const getUserDetail = async (id: number) => {
  const res = await getUserData(id)
  if (res.code === 200) {
    Object.assign(userData.value, res.data)
  }
}
// 根据用户名查询用户函数
const getUserBySearch = async () => {
  console.log('后续添加根据用户名查询用户的功能')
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
// 点击角色的回调
const handleEditRole = (row: UserData) => {
  isShowRoleDrawer.value = true
  console.log('row', row)
}
// 点击编辑用户的回调
const handleEditUser = async (row: UserData) => {
  // 重置表单校验
  ElFormRef.value?.clearValidate()
  idEdit.value = true
  isShowDrawer.value = true
  getUserDetail(row.id as number)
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
const nameValidator: FormItemRule['validator'] = (_rule, value: string, callback) => {
  if (value.trim().length > 4) {
    callback()
  } else {
    callback(new Error('姓名长度不能小于5个字符'))
  }
}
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
  name: [{ required: true, trigger: 'blur', validator: nameValidator }],
  username: [{ required: true, trigger: 'blur', validator: usernameValidator }],
  password: [{ required: true, trigger: 'blur', validator: passwordValidator }],
}

const checkedCities = ref(['Shanghai', 'Beijing'])
const cities = ['Shanghai', 'Beijing', 'Guangzhou', 'Shenzhen']
// 全选是否勾选的回调
const handleCheckAllChange = (val: CheckboxValueType) => {
  checkedCities.value = val ? cities : []
  isIndeterminate.value = false
}
// 选中的城市变化的回调
const handleCheckedCitiesChange = (value: CheckboxValueType[]) => {
  const checkedCount = value.length
  checkAll.value = checkedCount === cities.length
  isIndeterminate.value = checkedCount > 0 && checkedCount < cities.length
}
// handleRoleConfirm 点击角色确认的回调
const handleRoleConfirm = async () => {
  isShowRoleDrawer.value = false
}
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
          <el-input placeholder="请输入用户名" v-model="searchParams"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getUserBySearch">搜索</el-button>
          <el-button type="primary">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card style="margin-top: 20px">
      <el-button type="primary" @click="handleAddUser">添加用户</el-button>
      <el-button type="danger">批量删除</el-button>
      <!-- 用户信息table -->
      <el-table border style="margin-top: 10px" :data="userList">
        <el-table-column type="selection" align="center"></el-table-column>
        <el-table-column label="序号" type="index" align="center"></el-table-column>
        <el-table-column label="id" align="center" prop="id"></el-table-column>
        <el-table-column label="姓名" align="center" prop="name"></el-table-column>
        <el-table-column label="用户名" align="center" prop="username"></el-table-column>
        <el-table-column label="用户角色" align="center" prop="roleName"></el-table-column>
        <el-table-column label="创建时间" align="center" prop="createTime"></el-table-column>
        <el-table-column label="更新时间" align="center" prop="updateTime"></el-table-column>
        <el-table-column label="操作" align="center" width="200px">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="handleEditRole(row)">角色</el-button>
            <el-button type="primary" size="small" @click="handleEditUser(row)">编辑</el-button>
            <el-button type="danger" size="small">删除</el-button>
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
        <el-checkbox
          v-model="checkAll"
          :indeterminate="isIndeterminate"
          @change="handleCheckAllChange"
        >
          Check all
        </el-checkbox>
        <el-checkbox-group v-model="checkedCities" @change="handleCheckedCitiesChange">
          <el-checkbox v-for="city in cities" :label="city" :key="city">{{ city }}</el-checkbox>
        </el-checkbox-group>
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
