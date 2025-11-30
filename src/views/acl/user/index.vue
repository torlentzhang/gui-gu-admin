<script lang="ts" setup>
import { reactive } from 'vue'
import YunPagination from '@/components/YunElement/YunPagination.vue'
const pageParams = reactive({
  currentPage: 1,
  pageSize: 3,
  total: 100,
})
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
      <el-table border style="margin-top: 10px">
        <el-table-column type="selection" align="center"></el-table-column>
        <el-table-column label="序号" type="index" align="center"></el-table-column>
        <el-table-column label="id" align="center"></el-table-column>
        <el-table-column label="姓名" align="center"></el-table-column>
        <el-table-column label="用户名" align="center"></el-table-column>
        <el-table-column label="用户角色" align="center"></el-table-column>
        <el-table-column label="创建时间" align="center"></el-table-column>
        <el-table-column label="更新时间" align="center"></el-table-column>
        <el-table-column label="操作" align="center">
          <template #default>
            <el-button type="primary" size="small">编辑</el-button>
            <el-button type="danger" size="small">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <YunPagination
          v-model:current-page="pageParams.currentPage"
          v-model:page-size="pageParams.pageSize"
          :total="pageParams.total"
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
