<script lang="ts" setup>
import { reactive, onMounted } from 'vue'
// 引入api
import { reqShowSkuListByPage } from '@/api/product/sku'

const pageParams = reactive({
  pageNum: 1,
  pageSize: 3,
})

onMounted(async () => {
  const res = await reqShowSkuListByPage(pageParams)
  console.log('获取SKU列表成功', res.data.records)
})

defineOptions({ name: 'YunSKU' })
</script>

<template>
  <div>
    <el-card>
      <el-table></el-table>
      <template #footer>
        <YunPagination
          v-model:current-page="pageParams.pageNum"
          v-model:page-size="pageParams.pageSize"
        />
      </template>
    </el-card>
  </div>
</template>

<style scoped></style>
