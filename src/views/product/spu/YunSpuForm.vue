<script lang="ts" setup>
import { useSpuStore } from '@/store/modules/spu'
import { useCategoryStore } from '@/store/modules/category'
import { ref } from 'vue'

import type { SpuImage, SpuPoster } from '@/types/product/spu'

const spuStore = useSpuStore()
const categoryStore = useCategoryStore()
const spuFormParams = ref({
  category3Id: categoryStore.category3Id,
  spuName: '',
  description: '',
  spuImageList: [] as SpuImage[],
  spuPosterList: [] as SpuPoster[],
  tmId: 0,
})

// 监听spuData变化，初始化表单数据
const initSpuForm = () => {
  if (spuStore.spuData) {
    spuFormParams.value = spuStore.spuData
  }
}

// 点击提交的回调函数
const handleSubmit = () => {
  spuStore.formMode = ''
}
// 点击取消的回调函数
const handleCancel = () => {
  spuStore.formMode = ''
}

defineExpose({
  initSpuForm,
})
defineOptions({ name: 'YunSpuForm' })
</script>

<template>
  <el-form label-width="100px">
    <el-form-item label="SPU名称">
      <el-input v-model="spuFormParams.spuName"></el-input>
    </el-form-item>
    <el-form-item label="SPU品牌">
      <el-select style="width: 240px">
        <el-option label="选项1" value="1"></el-option>
        <el-option label="选项2" value="2"></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="SPU描述">
      <el-input type="textarea" placeholder="请输入SPU描述" v-model="spuFormParams.description"></el-input>
    </el-form-item>
    <el-form-item label="SPU图片">
      <el-upload
        v-model:file-list="fileList"
        action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
        list-type="picture-card"
        :on-preview="handlePictureCardPreview"
        :on-remove="handleRemove"
      >
        <el-icon><Plus /></el-icon>
      </el-upload>
    </el-form-item>
    <el-form-item label="SPU销售属性">
      <el-select style="width: 240px">
        <el-option label="选项1" value="1"></el-option>
        <el-option label="选项2" value="2"></el-option>
      </el-select>
      <el-button type="primary" style="margin-left: 10px">添加属性值</el-button>
      <el-table border style="margin: 10px 0" :data="[1, 2, 3, 4]">
        <el-table-column label="序号" type="index" width="100px"></el-table-column>
        <el-table-column label="属性值" prop="attrValueList"></el-table-column>
        <el-table-column label="属性值" prop="attrValueList"></el-table-column>
        <el-table-column label="操作" prop="attrValueList"></el-table-column>
      </el-table>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="handleSubmit">保存</el-button>
      <el-button type="primary" @click="handleCancel">取消</el-button>
    </el-form-item>
  </el-form>
</template>

<style scoped></style>
