<script lang="ts" setup>
// 引入SPU表单模式枚举
import { SpuFormMode } from '@/types/product/spu'

const emit = defineEmits(['changeComponent'])
const handleAdd = () => {
  emit('changeComponent', SpuFormMode.AddSku)
}
const handleEdit = () => {
  emit('changeComponent', SpuFormMode.EditSpu)
}
const handleSkuList = () => {
  console.log('查看SKU列表')
}
const handleDelete = () => {
  console.log('删除SPU')
}

defineOptions({ name: 'ShowSpuFrom' })
</script>

<template>
  <el-table border :data="[1, 2, 3]">
    <el-table-column width="100px" prop="spuName" label="序号" type="index" align="center" />
    <el-table-column prop="categoryName" label="SPU名称" align="center" />
    <el-table-column prop="createTime" label="SPU描述" align="center" />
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
