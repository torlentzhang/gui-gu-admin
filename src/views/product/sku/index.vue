<script lang="ts" setup>
import { reactive, onMounted, ref } from 'vue'
// 引入api
import { reqShowSkuListByPage } from '@/api/product/sku'
// 引入类型
import type { SkuData } from '@/types/product/sku'
// 引入组件
import YunPagination from '@/components/YunElement/YunPagination.vue'

const pageParams = reactive({ pageNum: 1, pageSize: 3 }) // 定义分页参数，初始值为第1页，每页3条数据
const skuList = ref<SkuData[]>([]) // 定义SKU列表，初始值为空数组
let total = ref(0) // 定义总记录数，初始值为0

onMounted(async () => {
  const res = await reqShowSkuListByPage(pageParams)
  skuList.value = res.data.records
  total.value = res.data.total
})

defineOptions({ name: 'YunSKU' })
</script>

<template>
  <div>
    <el-card>
      <el-table :data="skuList" border>
        <el-table-column label="SKU名称" align="center" prop="skuName" />
        <el-table-column label="SKU价格" align="center" prop="price" />
        <el-table-column label="SKU描述" align="center" prop="description" show-overflow-tooltip />
        <el-table-column label="SKU图片" align="center">
          <template #default="scope">
            <img :src="scope.row.skuImgUrl" style="width: 100px; height: 100px; margin: 0 auto" />
          </template>
        </el-table-column>
        <el-table-column label="SKU操作" align="center" width="300px">
          <template #default>
            <el-button type="primary" size="small">上架</el-button>
            <el-button type="primary" size="small">编辑</el-button>
            <el-button type="primary" size="small">详情</el-button>
            <el-button type="danger" size="small">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <YunPagination
          v-model:current-page="pageParams.pageNum"
          v-model:page-size="pageParams.pageSize"
          :total="total"
        />
      </template>
    </el-card>
  </div>
</template>

<style scoped></style>
