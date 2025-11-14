<script lang="ts" setup>
import { useSpuStore } from '@/store/modules/spu'

const spuStore = useSpuStore()
// 点击添加SKU的回调函数
const handleAdd = () => {
  spuStore.spuFormMode = 'add'
}
// 点击编辑SPU的回调函数
const handleEdit = () => {
  spuStore.spuFormMode = 'edit'
}
// 点击查看SKU列表的回调函数
const handleSkuList = () => {
  console.log('查看SKU列表')
}
// 点击删除SPU的回调函数
const handleDelete = () => {
  console.log('删除SPU')
}

defineOptions({ name: 'ShowSpuFrom' })
</script>

<template>
  <el-table border :data="spuStore.spuList">
    <el-table-column width="100px" prop="spuName" label="序号" type="index" align="center" />
    <el-table-column label="SPU名称" align="center" prop="spuName" />
    <el-table-column label="SPU描述" align="center" prop="description" show-overflow-tooltip />
    <el-table-column label="操作" align="center">
      <template #default>
        <el-button type="success" @click="handleAdd">添加</el-button>
        <el-button type="primary" @click="handleEdit">编辑</el-button>
        <el-button type="info" @click="handleSkuList">SKU列表</el-button>
        <el-button type="danger" @click="handleDelete">删除</el-button>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped></style>
