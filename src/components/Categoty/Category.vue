<script lang="ts" setup>
const { isDisabled = false } = defineProps<{ isDisabled?: boolean }>() // 是否禁用分类选择的标识

import { useCategoryStore } from '@/store/modules/category'
import { onMounted } from 'vue'

const categoryStore = useCategoryStore() // 引入分类模块的Pinia store

onMounted(async () => {
  getCategory1List()
})

// 获取一级分类列表
const getCategory1List = async () => {
  await categoryStore.setCategory1List()
}
// 一级分类下拉菜单的change回调
const handleCategory1Change = () => {
  categoryStore.category2Id = ''
  categoryStore.category3Id = ''
  categoryStore.category3List = []
  categoryStore.setCategory2List()
}
// 二级分类下拉菜单的change回调
const handleCategory2Change = () => {
  categoryStore.category3Id = ''
  categoryStore.setCategory3List()
}

defineOptions({ name: 'YunCategory' })
</script>

<template>
  <el-card>
    <el-form :inline="true" :disabled="isDisabled">
      <el-form-item label="一级分类:">
        <el-select
          style="width: 200px"
          v-model.number="categoryStore.category1Id"
          @change="handleCategory1Change"
        >
          <el-option
            v-for="category in categoryStore.category1List"
            :key="category.id"
            :label="category.name"
            :value="category.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="二级分类:">
        <el-select
          style="width: 200px"
          v-model.number="categoryStore.category2Id"
          @change="handleCategory2Change"
        >
          <el-option
            v-for="category in categoryStore.category2List"
            :key="category.id"
            :label="category.name"
            :value="category.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="三级分类:">
        <el-select style="width: 200px" v-model.number="categoryStore.category3Id">
          <el-option
            v-for="category in categoryStore.category3List"
            :key="category.id"
            :label="category.name"
            :value="category.id"
          ></el-option>
        </el-select>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<style scoped></style>
