<script lang="ts" setup>
import { useSpuStore } from '@/store/modules/spu'

const spuStore = useSpuStore()
// 点击取消的回调函数
const handleCancel = () => {
  spuStore.formMode = ''
}

defineOptions({ name: 'AddSkuForm' })
</script>

<template>
  <el-form label-width="120px">
    <el-form-item label="SKU名称：">
      <el-input placeholder="请输入SKU名称" />
    </el-form-item>
    <el-form-item label="价格(元)：">
      <el-input placeholder="价格（元）" type="number" />
    </el-form-item>
    <el-form-item label="重量(克)：">
      <el-input placeholder="重量（克）" type="number" />
    </el-form-item>
    <el-form-item label="sku描述：">
      <el-input placeholder="请输入sku描述" />
    </el-form-item>
    <!-- 平台属性内嵌form-start -->
    <el-form-item label="平台属性：">
      <el-form inline>
        <el-form-item label="手机一级">
          <el-select style="width: 200px" placeholder="请选择">
            <el-option label="苹果" value="1" />
            <el-option label="小米" value="2" />
            <el-option label="oppo" value="3" />
          </el-select>
        </el-form-item>
      </el-form>
    </el-form-item>
    <!-- 平台属性内嵌form-end -->
    <el-form-item label="图片名称：">
      <el-table border>
        <el-table-column type="selection" align="center" />
        <el-table-column label="图片" align="center" />
        <el-table-column label="图片名称" align="center" />
        <el-table-column label="操作" align="center"></el-table-column>
      </el-table>
    </el-form-item>
    <el-form-item>
      <el-button type="primary">保存</el-button>
      <el-button type="danger" @click="handleCancel">取消</el-button>
    </el-form-item>
  </el-form>
</template>

<style scoped></style>
