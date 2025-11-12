<script lang="ts" setup>
import { useCategoryStore } from '@/store/modules/category'
import { watch } from 'vue'
import { ref } from 'vue'
// 引入API接口
import { reqAttrValueList } from '@/api/product/attr'
// 引入类型定义
import type { AttrResData } from '@/types/product/attr'

const categoryStore = useCategoryStore() // 引入分类模块的Pinia store
const attrList = ref<AttrResData[]>([])
let addAttrCardTag = ref(false) // 是否显示添加平台属性的卡片
let attrName = ref('') // 平台属性名称

// 点击添加平台属性的回调
const addAttr = () => {
  addAttrCardTag.value = true
}

// 点击编辑的回调
const editAttr = (row: AttrResData) => {
  addAttrCardTag.value = true
  console.log('编辑属性:', row)
}

// 点击取消添加属性的回调
const cancelAddAttr = () => {
  addAttrCardTag.value = false
}

// 监听三级分类ID变化，获取属性值列表
watch(
  () => categoryStore.category3Id,
  async (newVal) => {
    if (newVal) {
      const res = await reqAttrValueList(categoryStore.category1Id, categoryStore.category2Id, newVal)
      if (res.code === 200) {
        console.log('属性值列表:', res.data)
        attrList.value = res.data
      }
    }
  },
)

defineOptions({ name: 'YunAttr' })
</script>

<template>
  <div class="attr-container">
    <YunCategory :isDisabled="addAttrCardTag"></YunCategory>
    <el-card style="margin: 10px 0">
      <!-- 平台属性展示卡片 -->
      <div v-show="!addAttrCardTag">
        <el-button type="primary" :disabled="!categoryStore.category3Id" @click="addAttr">添加平台属性</el-button>
        <el-table border style="margin: 10px 0" :data="attrList">
          <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
          <el-table-column label="属性名称" align="center" width="200px" prop="attrName"></el-table-column>
          <el-table-column label="属性值" align="center">
            <template #default="{ row }">
              <el-tag v-for="item in row.attrValueList" :key="item.attrValueId" style="margin: 0 5px">{{ item.valueName }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" width="200px">
            <template #default="{ row }">
              <el-button type="primary" size="small" icon="Edit" @click="editAttr(row)">编辑</el-button>
              <el-button type="danger" size="small" icon="Delete">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <!-- 添加属性值卡片 -->
      <div v-show="addAttrCardTag">
        <el-form :inline="true">
          <el-form-item label="属性名称">
            <el-input v-model="attrName" placeholder="请输入属性名称"></el-input>
          </el-form-item>
        </el-form>
        <el-button type="primary">添加属性值</el-button>
        <el-table border style="margin: 10px 0">
          <el-table-column label="序号" type="index" align="center" width="100px"></el-table-column>
          <el-table-column label="属性值" align="center"></el-table-column>
          <el-table-column label="操作" align="center"></el-table-column>
        </el-table>
        <el-button type="primary">保存</el-button>
        <el-button type="danger" @click="cancelAddAttr">取消</el-button>
      </div>
    </el-card>
  </div>
</template>

<style scoped lang="scss"></style>
