<script lang="ts" setup>
import { ref } from 'vue'

import { useSpuStore } from '@/store/modules/spu'
import { useCategoryStore } from '@/store/modules/category'

// 引入api
import { reqAttrList } from '@/api/product/attr'
import { reqSpuSaleAttr } from '@/api/product/spu'

// 引入类型
import type { AttrData } from '@/types/product/attr'
import type { SpuSaleAttr, SpuImage } from '@/types/product/spu'
import type { skuData } from '@/types/product/sku'

const spuStore = useSpuStore() // 引入spu仓库
const categoryStore = useCategoryStore() // 引入分类仓库
const attrList = ref<AttrData[]>([]) // 定义平台属性列表
const saleAttrList = ref<SpuSaleAttr[]>([]) // 定义销售属性列表
const spuImgList = ref<SpuImage[]>([]) // 定义spu图片列表
const skuFormParams = ref<skuData>({
  category3Id: categoryStore.category3Id,
  id: '',
  skuName: '',
  price: 0,
  tmId: spuStore.spuData.tmId as number,
  weight: 0,
  description: '',
  spuId: spuStore.spuData.id as number,
  skuImgUrl: '',
  skuAttrList: [],
  skuSaleAttrList: [],
})

// 初始化sku数据
const initSkuData = async () => {
  const res1 = await reqAttrList({
    category1Id: categoryStore.category1Id as number,
    category2Id: categoryStore.category2Id as number,
    category3Id: categoryStore.category3Id as number,
  })
  if (res1.code === 200) {
    attrList.value = res1.data
  }
  const res2 = await reqSpuSaleAttr(spuStore.spuData.id as number)
  if (res2.code === 200) {
    saleAttrList.value = res2.data
  }
  spuImgList.value = spuStore.spuData.spuImageList || []
  console.log('spuImgList', spuImgList.value)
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
          <el-select style="width: 200px" placeholder="请选择">
            <el-option
              v-for="attrValue in attr.attrValueList"
              :key="attrValue.id"
              :label="attrValue.valueName"
              :value="attrValue.id!"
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
          <el-select style="width: 200px" placeholder="请选择">
            <el-option
              v-for="saleAttrValue in saleAttr.saleAttrValueList"
              :key="saleAttrValue.id"
              :label="saleAttrValue.saleAttrValueName"
              :value="saleAttrValue.id!"
            />
          </el-select>
        </el-form-item>
      </el-form>
    </el-form-item>
    <!-- 销售属性内嵌form-end -->
    <el-form-item label="图片名称：">
      <el-table border :data="spuImgList">
        <el-table-column type="selection" align="center" />
        <el-table-column label="图片" align="center">
          <template #default="scope">
            <img class="skuform-table-image" :src="scope.row.imageUrl" />
          </template>
        </el-table-column>
        <el-table-column label="图片名称" align="center" prop="imageName" />
        <el-table-column label="操作" align="center">
          <template #default>
            <el-button type="danger">删除</el-button>
            <el-button type="danger">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-form-item>
    <el-form-item>
      <el-button type="primary">保存</el-button>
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
