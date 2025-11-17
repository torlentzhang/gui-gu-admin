<script lang="ts" setup>
import { useSpuStore } from '@/store/modules/spu'
import { useCategoryStore } from '@/store/modules/category'
import { ref, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
// 引入api
import { reqGetAllTradmarkList } from '@/api/product/tradmark'
import { reqSpuSaleAttr, reqSpuBaseSaleAttr, reqAddOrUpdateSpu } from '@/api/product/spu'
// 引入类型
import type { SpuImage, SpuPoster, SpuSaleAttr, BaseSaleAttr, SpuData } from '@/types/product/spu'
import type { Trademark } from '@/types/product/tradmark'
import type { UploadFile, UploadRawFile } from 'element-plus'
import type { UploadImgResponse } from '@/types/file'

const spuStore = useSpuStore() // 引入spu仓库
const categoryStore = useCategoryStore() // 引入分类仓库
const allTradmarkList = ref([] as Trademark[]) // 所有品牌列表
const baseSaleAttrList = ref([] as BaseSaleAttr[]) // 商品SPU全部基础销售属性列表
// 定义spu表单参数的响应式对象
const spuFormParams = ref<SpuData>({
  id: '',
  category3Id: categoryStore.category3Id, // 分类三级ID
  spuName: '', // 商品SPU名称
  description: '', // 商品SPU描述
  spuImageList: [] as SpuImage[], // 商品SPU图片列表
  spuPosterList: [] as SpuPoster[], // 商品SPU海报列表
  tmId: '', // 对应品牌id
  saleAttrList: [] as SpuSaleAttr[], // 商品SPU已有销售属性列表
})
const spuImageFileList = ref<Array<{ name: string; url: string }>>([]) // 商品SPU图片列表
let saleAttrIdAndValueName = ref('') // 商品SPU销售属性ID和名称
let dialogVisible = ref(false) // 定义对话框是否可见的响应式对象
let dialogImageUrl = ref('') // 定义对话框中显示的图片URL的响应式对象
// 计算属性：计算出属性下拉框的选项列表（过滤掉已有的属性）
const saleAttrOptions = computed(() => {
  const saleAttrList = spuFormParams.value.saleAttrList || []
  return baseSaleAttrList.value?.filter((item) => !saleAttrList.some((attr) => attr.id === item.id))
})
// 监听spuImageList变化，更新spuImageFileList
watch(
  () => spuFormParams.value.spuImageList,
  (newVal) => {
    spuImageFileList.value = newVal.map((item) => ({
      name: item.imageName,
      url: item.imageUrl,
    }))
  },
  { immediate: true, deep: true },
)
// 初始化表单数据的函数
const initSpuForm = async () => {
  if (spuStore.spuData) {
    spuFormParams.value = JSON.parse(JSON.stringify(spuStore.spuData)) // 商品SPU数据
  }
  const res1 = await reqGetAllTradmarkList()
  if (res1.code === 200) {
    allTradmarkList.value = res1.data.records // 所有品牌列表
  }
  const res2 = await reqSpuSaleAttr(spuStore.spuData.id!)
  if (res2.code === 200) {
    spuFormParams.value.saleAttrList = res2.data // 商品SPU销售属性列表
  }
  const res3 = await reqSpuBaseSaleAttr()
  if (res3.code === 200) {
    baseSaleAttrList.value = res3.data // 商品SPU基础销售属性列表
  }
}
// 清空spu表单数据
const clearSpuForm = async () => {
  spuFormParams.value = {
    id: '',
    category3Id: categoryStore.category3Id, // 分类三级ID
    spuName: '', // 商品SPU名称
    description: '', // 商品SPU描述
    spuImageList: [] as SpuImage[], // 商品SPU图片列表
    spuPosterList: [] as SpuPoster[], // 商品SPU海报列表
    tmId: '', // 对应品牌id
    saleAttrList: [] as SpuSaleAttr[], // 商品SPU已有销售属性列表
  }
  const res1 = await reqGetAllTradmarkList()
  if (res1.code === 200) {
    allTradmarkList.value = res1.data.records // 所有品牌列表
  }
  const res3 = await reqSpuBaseSaleAttr()
  if (res3.code === 200) {
    baseSaleAttrList.value = res3.data // 商品SPU基础销售属性列表
  }
}

// 点击图片预览的回调函数
const handlePictureCardPreview = (file: UploadFile) => {
  dialogVisible.value = true
  dialogImageUrl.value = file.url!
}
// 上传图片前的回调函数
const handleBeforeUpload = (file: UploadRawFile) => {
  //限制文件必须是图片格式并且不大于4MB
  if (!file.type.includes('image/')) {
    ElMessage.error('上传图片只能是图片格式!')
    return false
  }
  if (file.size > 4 * 1024 * 1024) {
    ElMessage.error('上传图片大小不能超过4MB!')
    return false
  }
  return true
}
// 上传图片成功后的回调函数(将上传成功的图片返回的结果添加到图片列表中)
const handleUploadSuccess = (res: UploadImgResponse) => {
  if (res.code === 200) {
    spuFormParams.value.spuImageList.push({
      imageName: res.data.message,
      imageUrl: res.data.imgUrl,
      spuId: spuStore.spuData.id!,
      id: spuFormParams.value.spuImageList.length + 1,
    })
  }
}
// 添加销售属性的回调函数
const handleAddAttrValue = () => {
  const attrArray = saleAttrIdAndValueName.value.split(':')
  // 检查是否已存在相同的销售属性
  const existingAttr = spuFormParams.value.saleAttrList!.find((item) => item.id === attrArray[0])
  if (existingAttr) {
    ElMessage.error('已存在相同的销售属性，请选择其他属性')
    return
  }
  const newSaleAttr: SpuSaleAttr = {
    id: attrArray[0],
    spuId: spuStore.spuData.id!,
    saleAttrName: attrArray[1] || '',
    saleAttrValueList: [],
  }
  spuFormParams.value.saleAttrList!.push(newSaleAttr)
}
// 点击加号的回调函数
const toEdit = (row: SpuSaleAttr) => {
  row.editFlag = true
  row.saleAttrValue = ''
}
// 销售属性值输入框失去焦点的回调函数
const handleAttrValueBlur = (row: SpuSaleAttr) => {
  const { id, saleAttrValue } = row
  row.editFlag = false
  // 检查销售属性值是否为空
  if (!saleAttrValue) {
    ElMessage.error('请输入销售属性值')
    return
  }
  // 检查是否已存在相同的销售属性值
  const repeat = row.saleAttrValueList.find((item) => item.saleAttrValueName === saleAttrValue)
  if (repeat) {
    ElMessage.error('属性值重复')
    return
  }
  row.saleAttrValueList.push({
    id: row.saleAttrValueList.length + 1,
    saleAttrValueName: saleAttrValue || '',
    baseSaleAttrId: id || '',
  })
}
// 删除销售属性的回调函数
const handleDeleteAttr = (id: number | string) => {
  spuFormParams.value.saleAttrList = spuFormParams.value.saleAttrList!.filter(
    (item) => item.id !== id,
  )
}
// 点击提交的回调函数
const handleSubmit = async () => {
  console.log('=======>', spuFormParams.value)
  const res = await reqAddOrUpdateSpu(spuFormParams.value)
  console.log('新增SPU结果:', res)
  if (res.code === 200) {
    ElMessage.success('新增SPU成功')
    spuStore.formMode = ''
  } else {
    ElMessage.error('新增SPU失败')
  }
}
// 点击取消的回调函数
const handleCancel = () => {
  spuStore.formMode = ''
}

defineExpose({ initSpuForm, clearSpuForm })
defineOptions({ name: 'YunSpuForm' })
</script>

<template>
  <el-form label-width="100px">
    <el-form-item label="SPU名称">
      <el-input v-model="spuFormParams.spuName"></el-input>
    </el-form-item>
    <el-form-item label="SPU品牌">
      <el-select style="width: 240px" v-model="spuFormParams.tmId">
        <el-option
          v-for="item in allTradmarkList"
          :key="item.id"
          :label="item.name"
          :value="item.id"
        ></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="SPU描述">
      <el-input
        type="textarea"
        placeholder="请输入SPU描述"
        v-model="spuFormParams.description"
      ></el-input>
    </el-form-item>
    <el-form-item label="SPU图片">
      <el-upload
        v-model:file-list="spuImageFileList"
        action="/api/file/upload/image"
        list-type="picture-card"
        :on-preview="handlePictureCardPreview"
        :before-upload="handleBeforeUpload"
        :on-success="handleUploadSuccess"
      >
        <el-icon><Plus /></el-icon>
      </el-upload>
      <el-dialog v-model="dialogVisible">
        <img w-full :src="dialogImageUrl" alt="Preview Image" />
      </el-dialog>
    </el-form-item>
    <el-form-item label="SPU销售属性">
      <el-select style="width: 240px" v-model="saleAttrIdAndValueName">
        <el-option
          v-for="item in saleAttrOptions"
          :key="item.id"
          :label="item.saleAttrName"
          :value="`${item.id}:${item.saleAttrName}`"
        ></el-option>
      </el-select>
      <el-button
        type="primary"
        style="margin-left: 10px"
        :disabled="!saleAttrIdAndValueName"
        @click="handleAddAttrValue"
      >
        添加属性
      </el-button>
      <el-table border style="margin: 10px 0" :data="spuFormParams.saleAttrList">
        <el-table-column label="序号" type="index" width="100px" align="center"></el-table-column>
        <el-table-column label="属性名" prop="saleAttrName" align="center"></el-table-column>
        <el-table-column label="属性值" prop="attrValueList" align="center">
          <template #default="{ row }">
            <el-tag v-for="item in row.saleAttrValueList" :key="item.id">
              {{ item.saleAttrValueName }}
            </el-tag>
            <el-input
              v-focus="true"
              v-model="row.saleAttrValue"
              @blur="handleAttrValueBlur(row)"
              v-if="row.editFlag"
              placeholder="请输入属性值"
              size="small"
              style="width: 100px"
            ></el-input>
            <el-button
              v-else
              @click="toEdit(row)"
              type="primary"
              size="small"
              icon="Plus"
            ></el-button>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button type="danger" size="small" @click="handleDeleteAttr(scope.row.id)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="handleSubmit">保存</el-button>
      <el-button type="primary" @click="handleCancel">取消</el-button>
    </el-form-item>
  </el-form>
</template>

<style scoped></style>
