<script lang="ts" setup>
import { reactive, watch, ref } from 'vue'
import { ElMessage } from 'element-plus'
// 引入api
import { reqShowSkuListByPage } from '@/api/product/sku'
import { reqOnSale, reqOffSale } from '@/api/product/sku'
// 引入类型
import type { SkuData } from '@/types/product/sku'
// 引入枚举
import { SkuSaleStatus } from '@/types/product/sku'
// 引入组件
import YunPagination from '@/components/YunElement/YunPagination.vue'

const pageParams = reactive({ pageNum: 1, pageSize: 3 }) // 定义分页参数，初始值为第1页，每页3条数据
const skuList = ref<SkuData[]>([]) // 定义SKU列表，初始值为空数组
let total = ref(0) // 定义总记录数，初始值为0

// 定义获取SKU列表的函数
const getSkuList = async () => {
  const res = await reqShowSkuListByPage(pageParams)
  skuList.value = res.data.records
  total.value = res.data.total
}

// 监听分页参数变化，触发获取SKU列表函数
watch(
  () => pageParams,
  () => {
    getSkuList()
  },
  { immediate: true, deep: true },
)

// 定义上架函数
const handleOnSale = async (row: SkuData) => {
  const res = await reqOnSale(row.id as number)
  if (res.code === 200) {
    ElMessage.success('上架成功')
  } else {
    ElMessage.error(res.message || '上架失败')
  }
  getSkuList()
}

// 定义下架函数
const handleOffSale = async (row: SkuData) => {
  const res = await reqOffSale(row.id as number)
  if (res.code === 200) {
    ElMessage.success('下架成功')
  } else {
    ElMessage.error(res.message || '下架失败')
  }
  getSkuList()
}

defineOptions({ name: 'YunSKU' })
</script>

<template>
  <div>
    <el-card>
      <el-table :data="skuList" border ref="skuTableRef">
        <el-table-column label="SKU ID" align="center" type="index" prop="id" width="150px" />
        <el-table-column label="SKU名称" align="center" prop="skuName" width="300px" />
        <el-table-column label="SKU重量" align="center" prop="weight" width="150px" />
        <el-table-column label="SKU价格" align="center" prop="price" width="150px" />
        <el-table-column
          label="SKU描述"
          align="center"
          prop="description"
          show-overflow-tooltip
          width="300px"
        />
        <el-table-column label="SKU图片" align="center" width="300px">
          <template #default="scope">
            <img :src="scope.row.skuImgUrl" style="width: 100px; height: 100px; margin: 0 auto" />
          </template>
        </el-table-column>
        <el-table-column label="SKU操作" align="center" width="300px" fixed="right">
          <template #default="{ row }">
            <el-button
              v-if="row.skuSaleStatus === SkuSaleStatus.OFF_SALE"
              @click="handleOnSale(row)"
              type="primary"
              size="small"
            >
              上架
            </el-button>
            <el-button v-else type="default" size="small" @click="handleOffSale(row)">
              下架
            </el-button>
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
