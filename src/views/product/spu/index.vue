<script lang="ts" setup>
import {
  shallowRef,
  watchEffect,
  onMounted,
  watch,
  ref,
  useTemplateRef,
  nextTick,
  onBeforeUnmount,
} from 'vue'
// 引入仓库
import { useSpuStore } from '@/store/modules/spu'
import { useCategoryStore } from '@/store/modules/category'
// 引入api
import { reqShowSkuList } from '@/api/product/sku'
import { reqDeleteSpu } from '@/api/product/spu'

// 引入子组件
import YunSpuForm from './YunSpuForm.vue'
import YunSkuForm from './YunSkuForm.vue'
import YunPagination from '@/components/YunElement/YunPagination.vue'
// 引入类型
import type { Component } from 'vue'
import type { SpuData } from '@/types/product/spu'
import type { SkuData } from '@/types/product/sku'

const spuStore = useSpuStore() // 引入spu仓库
const categoryStore = useCategoryStore() // 引入分类仓库
const formRef = useTemplateRef<typeof YunSpuForm>('formRef') // 引入spu表单组件的引用
// 定义分页参数的响应式对象
const pageParams = ref({
  pageNum: 1,
  pageSize: 3,
  category3Id: categoryStore.category3Id,
})
const skuList = ref<SkuData[]>([]) // 定义SKU列表的响应式对象
let currentComponent = shallowRef<Component>() // 定义当前显示的组件的响应式对象
let skuListDialogVisible = ref(false) // 定义SKU列表弹窗的可见性响应式对象

onMounted(() => {
  spuStore.getSpuList(pageParams.value) // 初始化时发送请求获取spu列表
})
// 监听分页参数改变发送请求
watch(
  () => [categoryStore.category3Id, pageParams.value.pageNum, pageParams.value.pageSize],
  (newVal) => {
    if (newVal) {
      pageParams.value.category3Id = categoryStore.category3Id
      spuStore.getSpuList(pageParams.value)
    }
  },
)
// 监听spuformMode变化，根据模式切换组件
watchEffect(() => {
  switch (spuStore.formMode) {
    case 'spu':
      currentComponent.value = YunSpuForm
      break
    case 'sku':
      currentComponent.value = YunSkuForm
      break
  }
})

// 点击添加SPU的回调函数
const handleAddSpu = () => {
  spuStore.formMode = 'spu'
  spuStore.spuData = {} as SpuData
  nextTick(() => {
    formRef.value?.clearSpuForm() // 清空spu表单数据
  })
}
// 点击添加SKU的回调函数
const handleAddSku = (row: SpuData) => {
  spuStore.formMode = 'sku'
  spuStore.spuData = row // 设置spuData为当前行数据
  nextTick(() => {
    formRef.value?.initSkuData()
  })
}
// 点击编辑SPU的回调函数
const handleEdit = (row: SpuData) => {
  spuStore.formMode = 'spu' // 设置表单模式为spu
  spuStore.spuData = row // 设置spuData为当前行数据
  // 等待组件挂载完成后初始化表单数据
  nextTick(() => {
    if (spuStore.formMode === 'spu') {
      formRef.value?.initSpuForm()
    }
  })
}
// 点击查看SKU列表的回调函数
const handleSkuList = async (spuId: number) => {
  const res = await reqShowSkuList(spuId)
  if (res.code === 200) {
    skuList.value = res.data
    skuListDialogVisible.value = true
  } else {
    alert(res.message || '获取SKU列表失败')
  }
}
// 点击删除SPU的回调函数
const handleDelete = async (spuId: number) => {
  const res = await reqDeleteSpu(spuId)
  if (res.code === 200) {
    spuStore.getSpuList(pageParams.value) // 删除成功后刷新spu列表
  } else {
    alert(res.message || '删除失败')
  }
}

onBeforeUnmount(() => {
  spuStore.$reset() // 组件卸载时重置spu仓库
  categoryStore.$reset() // 组件卸载时重置分类仓库
})

defineOptions({ name: 'YunSPU' })
</script>

<template>
  <div class="spu-container">
    <!-- 分类 -->
    <YunCategory />
    <!-- SPU卡片 -->
    <el-card style="margin: 10px 0">
      <template #header>
        <el-button
          :disabled="!categoryStore.category3Id"
          type="primary"
          icon="Plus"
          @click="handleAddSpu"
        >
          添加SPU
        </el-button>
      </template>
      <el-table border :data="spuStore.spuList" v-show="!spuStore.formMode">
        <el-table-column width="100px" prop="spuName" label="序号" type="index" align="center" />
        <el-table-column label="SPU名称" align="center" prop="spuName" />
        <el-table-column label="SPU描述" align="center" prop="description" show-overflow-tooltip />
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button type="success" @click="handleAddSku(scope.row)">添加SKU</el-button>
            <el-button type="primary" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button type="info" @click="handleSkuList(scope.row.id)">SKU列表</el-button>
            <el-popconfirm
              title="确认删除该SPU吗？"
              @confirm="handleDelete(scope.row.id)"
              width="200px"
            >
              <template #reference>
                <el-button type="danger">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <div v-show="spuStore.formMode">
        <keep-alive>
          <component :is="currentComponent" ref="formRef" />
        </keep-alive>
      </div>
      <template #footer>
        <YunPagination
          v-model:current-page="pageParams.pageNum"
          v-model:page-size="pageParams.pageSize"
          :total="spuStore.total"
        />
      </template>
    </el-card>
    <el-dialog v-model="skuListDialogVisible">
      <el-table :data="skuList" border>
        <el-table-column label="sku名称" align="center" prop="skuName" />
        <el-table-column label="SKU价格" align="center" prop="price" />
        <el-table-column label="SKU描述" align="center" prop="description" show-overflow-tooltip />
        <el-table-column label="SKU图片" align="center">
          <template #default="scope">
            <img :src="scope.row.skuImgUrl" style="width: 100px; height: 100px; margin: 0 auto" />
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<style scoped></style>
