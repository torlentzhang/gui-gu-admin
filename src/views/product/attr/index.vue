<script lang="ts" setup>
import { useCategoryStore } from '@/store/modules/category'
import { watch, ref, onBeforeUnmount } from 'vue'
import { ElMessage } from 'element-plus'
// 引入API接口
import {
  reqAttrList,
  reqAddOrUpdateAttr,
  reqDeleteAttr,
  reqDeleteAttrValue,
} from '@/api/product/attr'
// 引入类型定义
import type { AttrData, AttrValue, GetAttrValueListRequest } from '@/types/product/attr'

const categoryStore = useCategoryStore() // 引入分类模块的Pinia store
const attrList = ref<AttrData[]>([]) // 属性列表
const attrParams = ref<AttrData>({
  attrName: '',
  attrValueList: [],
  categoryId: '',
  categoryLevel: 3,
})
let addAttrCardTag = ref(false) // 是否显示添加平台属性的卡片

// 获取属性值列表
const getAttrList = async (category3Id: number | string) => {
  const data: GetAttrValueListRequest = {
    category1Id: Number(categoryStore.category1Id),
    category2Id: Number(categoryStore.category2Id),
    category3Id: Number(category3Id),
  }
  const res = await reqAttrList(data)
  if (res.code === 200) {
    attrList.value = res.data
  }
}

// 点击添加平台属性的回调
const addAttr = () => {
  addAttrCardTag.value = true
  // 清空输入框
  Object.assign(attrParams.value, {
    attrName: '',
    attrValueList: [],
    categoryId: categoryStore.category3Id,
    categoryLevel: 3,
  })
}

// 点击添加属性值的回调
const addAttrValue = () => {
  attrParams.value.attrValueList.push({ valueName: '', isEdit: true })
}

// 点击编辑的回调
const editAttr = (row: AttrData) => {
  addAttrCardTag.value = true
  // 赋值给表单
  Object.assign(attrParams.value, JSON.parse(JSON.stringify(row)))
}
// 处理属性值输入框失去焦点的回调
const handleBlur = (row: AttrValue, index: number) => {
  // 检查属性值是否为空
  if (row.valueName.trim() === '') {
    attrParams.value.attrValueList.splice(index, 1)
    ElMessage.warning('属性值不能为空')
    return
  }
  // 检查是否重复
  let repeat = attrParams.value.attrValueList.find((item) => {
    if (item !== row) {
      return item.valueName === row.valueName
    }
  })
  if (repeat) {
    attrParams.value.attrValueList.splice(index, 1)
    ElMessage.warning('属性值已存在')
    return
  }
  row.isEdit = false
}
// 点击保存的回调
const saveAttr = async () => {
  const res = await reqAddOrUpdateAttr(attrParams.value)
  if (res.code === 200) {
    addAttrCardTag.value = false
    ElMessage.success('保存属性成功')
  } else {
    ElMessage.error(res?.message || '保存属性失败')
  }
  // 刷新属性值列表
  await getAttrList(categoryStore.category3Id)
}
// 点击取消属性的回调
const cancelAddAttr = () => {
  addAttrCardTag.value = false
}

// 删除属性的回调
const deleteAttr = async (attrId: number) => {
  const res = await reqDeleteAttr(attrId)
  if (res.code === 200) {
    ElMessage.success('删除属性成功')
  } else {
    ElMessage.error(res?.message || '删除属性失败')
  }
  // 刷新属性值列表
  await getAttrList(categoryStore.category3Id)
}

// 删除属性值的回调
const deleteAttrValue = async (id: number) => {
  const res = await reqDeleteAttrValue(id)
  if (res.code === 200) {
    ElMessage.success('删除属性值成功')
    // 刷新属性值列表
    await getAttrList(categoryStore.category3Id)
    // 刷新属性值列表
    attrParams.value.attrValueList = attrParams.value.attrValueList.filter((item) => item.id !== id)
  } else {
    ElMessage.error(res?.message || '删除属性值失败')
  }
  // 刷新属性值列表
  await getAttrList(categoryStore.category3Id)
}

// 监听三级分类ID变化，获取属性值列表
watch(
  () => categoryStore.category3Id,
  async (newVal) => {
    if (newVal) {
      await getAttrList(newVal)
    }
  },
)
onBeforeUnmount(() => {
  // 组件卸载时清空store的分类
  categoryStore.$reset()
})

defineOptions({ name: 'YunAttr' })
</script>

<template>
  <div class="attr-container">
    <YunCategory :isDisabled="addAttrCardTag"></YunCategory>
    <el-card style="margin: 10px 0">
      <!-- 平台属性展示卡片 -->
      <div v-show="!addAttrCardTag">
        <el-button type="primary" :disabled="!categoryStore.category3Id" @click="addAttr">
          添加平台属性
        </el-button>
        <el-table border style="margin: 10px 0" :data="attrList">
          <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
          <el-table-column
            label="属性名称"
            align="center"
            width="200px"
            prop="attrName"
          ></el-table-column>
          <el-table-column label="属性值" align="center">
            <template #default="{ row }">
              <el-tag v-for="item in row.attrValueList" :key="item.id" style="margin: 0 5px">
                {{ item.valueName }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" width="200px">
            <template #default="{ row }">
              <el-button type="primary" size="small" icon="Edit" @click="editAttr(row)">
                编辑
              </el-button>
              <el-button type="danger" size="small" icon="Delete" @click="deleteAttr(row.id)">
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <!-- 添加属性值卡片 -->
      <div v-show="addAttrCardTag">
        <el-form :inline="true">
          <el-form-item label="属性名称">
            <el-input v-model="attrParams.attrName" placeholder="请输入属性名称"></el-input>
          </el-form-item>
        </el-form>
        <el-button type="primary" :disabled="!attrParams.attrName" @click="addAttrValue">
          添加属性值
        </el-button>
        <el-table border style="margin: 10px 0" :data="attrParams.attrValueList">
          <el-table-column label="序号" type="index" align="center" width="100px"></el-table-column>
          <el-table-column label="属性值" align="center">
            <template #default="{ row, $index }">
              <div v-if="row.isEdit">
                <el-input
                  v-focus
                  @blur="handleBlur(row, $index)"
                  v-model="row.valueName"
                  placeholder="请输入属性值"
                ></el-input>
              </div>
              <div v-else>
                <p>{{ row.valueName }}</p>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center">
            <template #default="{ row }">
              <el-button type="primary" size="small" icon="Edit" @click="row.isEdit = true">
                编辑
              </el-button>
              <el-button type="danger" size="small" icon="Delete" @click="deleteAttrValue(row.id)">
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-button
          type="primary"
          @click="saveAttr"
          :disabled="!attrParams.attrName || attrParams.attrValueList.length === 0"
        >
          保存
        </el-button>
        <el-button type="danger" @click="cancelAddAttr">取消</el-button>
      </div>
    </el-card>
  </div>
</template>

<style scoped lang="scss"></style>
