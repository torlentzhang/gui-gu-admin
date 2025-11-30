<script lang="ts" setup>
import { reactive, ref, watch } from 'vue'
// 引入api
import { getUserList } from '@/api/acl'
// 引入类型
import type { UserData } from '@/types'
// 引入自定义组件
import YunPagination from '@/components/YunElement/YunPagination.vue'

// 分页查询参数
const pageParams = reactive({
  pageNum: 1,
  pageSize: 3,
})
const userList = ref<UserData[]>([]) // 用户列表
let total = ref(0) // 总记录数

// 获取用户列表函数
const getUserListData = async () => {
  const res = await getUserList(pageParams)
  if (res.code === 200) {
    total.value = res.data.total
    userList.value = res.data.records
  }
  console.log(userList.value)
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
          <el-input placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary">搜索</el-button>
          <el-button type="primary">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card style="margin-top: 20px">
      <el-button type="primary">添加用户</el-button>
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
          <template #default>
            <el-button type="primary" size="small">角色</el-button>
            <el-button type="primary" size="small">编辑</el-button>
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
  </div>
</template>

<style scoped>
.search-form {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
