<script lang="ts" setup>
import { ref, useTemplateRef } from 'vue'
import { ElMessage } from 'element-plus'

import { useSpuStore } from '@/store/modules/spu'
import { useCategoryStore } from '@/store/modules/category'

// 引入api
import { reqAttrList } from '@/api/product/attr'
import { reqSpuSaleAttr } from '@/api/product/spu'
import { reqAddSku } from '@/api/product/sku'

// 引入类型
import type { SpuImage } from '@/types/product/spu'
import type { skuData, skuAttrId, skuSaleAttrId, skuAttr, skuSaleAttr } from '@/types/product/sku'

const spuStore = useSpuStore() // 引入spu仓库
const categoryStore = useCategoryStore() // 引入分类仓库
const attrList = ref<skuAttr[]>([]) // 定义平台属性列表
const saleAttrList = ref<skuSaleAttr[]>([]) // 定义销售属性列表
const spuImgList = ref<SpuImage[]>([]) // 定义spu图片列表
const skuFormParams = ref<skuData>({
  category3Id: categoryStore.category3Id,
  skuName: '',
  price: 0,
  tmId: spuStore.spuData.tmId as number,
  weight: 0,
  description: '',
  spuId: spuStore.spuData.id as number,
  skuImgUrl: '',
  skuAttrIdList: [] as skuAttrId[],
  skuSaleAttrIdList: [] as skuSaleAttrId[],
})
// 定义spu图片表格的引用
const skuImgTable = useTemplateRef('skuImgTable')

// 初始化sku数据
const initSkuData = async () => {
  // 初始化平台属性列表
  const res1 = await reqAttrList({
    category1Id: categoryStore.category1Id as number,
    category2Id: categoryStore.category2Id as number,
    category3Id: categoryStore.category3Id as number,
  })
  if (res1.code === 200) {
    Object.assign(attrList.value, res1.data)
  }
  // 初始化销售属性列表
  const res2 = await reqSpuSaleAttr(spuStore.spuData.id as number)
  if (res2.code === 200) {
    Object.assign(saleAttrList.value, res2.data)
  }
  // 初始化spu图片列表
  spuImgList.value = spuStore.spuData.spuImageList || []
}
// 点击选中图片的回调函数
const handleImgSelect = (row: SpuImage) => {
  // 先将所有图片的选中状态取消
  skuImgTable.value?.clearSelection()
  // 再将当前图片的选中状态设置为true
  skuImgTable.value?.toggleRowSelection(row, true)
  skuFormParams.value.skuImgUrl = row.imageUrl
}
// 点击取消选中图片的回调函数
const handleCancelSelect = (row: SpuImage) => {
  skuImgTable.value?.toggleRowSelection(row, false)
}
// 点击保存的回调函数
const handleSaveSku = async () => {
  // 整理平台属性参数
  skuFormParams.value.skuAttrIdList = attrList.value.reduce((prev, cur) => {
    if (cur.attrIdAndValueId) {
      const [attrId, attrValueId] = cur.attrIdAndValueId.split(':')
      prev.push({
        attrId: Number(attrId),
        attrValueId: Number(attrValueId),
      })
    }
    return prev
  }, [] as skuAttrId[])
  // 整理销售属性参数
  skuFormParams.value.skuSaleAttrIdList = saleAttrList.value.reduce((prev, cur) => {
    if (cur.SaleAttrIdAndValueId) {
      const [saleAttrId, saleAttrValueId] = cur.SaleAttrIdAndValueId.split(':')
      prev.push({
        SaleAttrId: Number(saleAttrId),
        SaleAttrValueId: Number(saleAttrValueId),
      })
    }
    return prev
  }, [] as skuSaleAttrId[])
  // 调用添加sku接口
  const res = await reqAddSku(skuFormParams.value)
  if (res.code === 200) {
    ElMessage.success('添加成功')
    // 清空表单数据
    Object.assign(skuFormParams.value, {
      skuName: '',
      price: 0,
      weight: 0,
      description: '',
      skuImgUrl: '',
      skuAttrIdList: [] as skuAttrId[],
      skuSaleAttrIdList: [] as skuSaleAttrId[],
    })
    // 清空平台属性选择
    attrList.value.forEach((attr) => {
      attr.attrIdAndValueId = ''
    })
    // 清空销售属性选择
    saleAttrList.value.forEach((saleAttr) => {
      saleAttr.SaleAttrIdAndValueId = ''
    })
    // 取消选中所有图片
    skuImgTable.value?.clearSelection()
    spuStore.formMode = ''
  } else {
    ElMessage.error(res.message || '添加失败')
  }
}
// 点击取消的回调函数
const handleCancel = () => {
  spuStore.formMode = ''
}

defineExpose({ initSkuData })
defineOptions({ name: 'AddSkuForm' })
</script>

<template>
  <el-form label-width="120px">
    <el-form-item label="SKU名称：">
      <el-input placeholder="请输入SKU名称" v-model="skuFormParams.skuName" />
    </el-form-item>
    <el-form-item label="价格(元)：">
      <el-input placeholder="价格（元）" type="number" v-model="skuFormParams.price" />
    </el-form-item>
    <el-form-item label="重量(克)：">
      <el-input placeholder="重量（克）" type="number" v-model="skuFormParams.weight" />
    </el-form-item>
    <el-form-item label="sku描述：">
      <el-input placeholder="请输入sku描述" v-model="skuFormParams.description" />
    </el-form-item>
    <!-- 平台属性内嵌form-start -->
    <el-form-item label="平台属性：">
      <el-form inline label-width="80px">
        <el-form-item v-for="attr in attrList" :key="attr.id" :label="attr.attrName">
          <el-select style="width: 200px" v-model="attr.attrIdAndValueId">
            <el-option
              v-for="attrValue in attr.attrValueList"
              :key="attrValue.id"
              :label="attrValue.valueName"
              :value="`${attr.id}:${attrValue.id}`"
            />
          </el-select>
        </el-form-item>
      </el-form>
    </el-form-item>
    <!-- 平台属性内嵌form-end -->
    <!-- 销售属性内嵌form-start -->
    <el-form-item label="销售属性：">
      <el-form inline label-width="80px">
        <el-form-item
          v-for="saleAttr in saleAttrList"
          :key="saleAttr.id"
          :label="saleAttr.saleAttrName"
        >
          <el-select style="width: 200px" v-model="saleAttr.SaleAttrIdAndValueId">
            <el-option
              v-for="saleAttrValue in saleAttr.saleAttrValueList"
              :key="saleAttrValue.id"
              :label="saleAttrValue.saleAttrValueName"
              :value="`${saleAttr.id}:${saleAttrValue.id}`"
            />
          </el-select>
        </el-form-item>
      </el-form>
    </el-form-item>
    <!-- 销售属性内嵌form-end -->
    <el-form-item label="图片名称：">
      <el-table border :data="spuImgList" ref="skuImgTable">
        <el-table-column type="selection" align="center" />
        <el-table-column label="图片" align="center">
          <template #default="scope">
            <img class="skuform-table-image" :src="scope.row.imageUrl" />
          </template>
        </el-table-column>
        <el-table-column label="图片名称" align="center" prop="imageName" />
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button type="primary" @click="handleImgSelect(scope.row)">选中</el-button>
            <el-button type="danger" @click="handleCancelSelect(scope.row)">取消</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="handleSaveSku">保存</el-button>
      <el-button type="danger" @click="handleCancel">取消</el-button>
    </el-form-item>
  </el-form>
</template>

<style scoped>
.skuform-table-image {
  width: 100px;
  height: 100px;
  margin: 0 auto;
}
</style>
