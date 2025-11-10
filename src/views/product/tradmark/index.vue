<script lang="ts" setup>
import { ref } from 'vue' // 引入 ref 用于响应式数据
import { onMounted } from 'vue' // 引入 onMounted 用于组件挂载时调用
import { ElMessage } from 'element-plus' // 引入 Element Plus 的消息提示组件

import { reqGetTradmarkList, reqAddTradmark, reqUpdateTradmark } from '@/api/product/tradmark' // 引入获取品牌列表的 API 函数

// 类型引入
import type { trademark, addTrademarkRequest, updateTrademarkRequest } from '@/types/product/tradmark' // 引入品牌类型
import type { UploadRawFile, UploadFile } from 'element-plus' // 引入 Element Plus 的上传组件类型
import type { uploadLogoImgResponse } from '@/types/file' // 引入上传品牌logo响应参数类型

// 定义数据
const currentPage = ref(1) // 当前页码
const pageSize = ref(3) // 每页显示数量
const total = ref(0) // 品牌总数
const trademarkList = ref<trademark[]>([]) // 品牌列表数据
const isDialogShow = ref(false) // 对话框显示状态
const DiaLogMode = ref('')
const addTrademarkForm = ref<addTrademarkRequest>({ name: '', logoUrl: '' }) // 添加品牌表单数据
const uploadTrademarkForm = ref<updateTrademarkRequest>({ name: '', logoUrl: '', id: -1 }) // 更新品牌表单数据

onMounted(() => {
  getTradmarkList() // 组件挂载时调用获取品牌列表
})

// 封装获取品牌列表数据函数
const getTradmarkList = async () => {
  const res = await reqGetTradmarkList(currentPage.value, pageSize.value)
  if (res.code === 200) {
    total.value = res.data.total // 品牌总数
    trademarkList.value = res.data.records // 品牌列表数据
  } else {
    ElMessage.error('获取品牌列表失败')
  }
}
// 点击编辑的回调
const handleEdit = (row: trademark) => {
  // 设置对话框模式为编辑
  DiaLogMode.value = 'edit'
  // 显示对话框
  isDialogShow.value = true
  // 赋值编辑品牌数据到表单
  addTrademarkForm.value.name = row.name
  addTrademarkForm.value.logoUrl = row.logoUrl
  uploadTrademarkForm.value.id = row.id
}
// 点击添加品牌的回调
const handleAdd = () => {
  // 设置对话框模式为添加
  DiaLogMode.value = 'add'
  // 清空表单数据
  addTrademarkForm.value = { name: '', logoUrl: '' }
  // 显示对话框
  isDialogShow.value = true
}
// 点击取消的回调
const cancel = () => {
  // 隐藏对话框
  isDialogShow.value = false
}
// 添加品牌点击确定的回调
const confirm = async () => {
  if (DiaLogMode.value === 'add') {
    // 调用添加品牌 API
    const res = await reqAddTradmark(addTrademarkForm.value)
    if (res.code === 200) {
      // 隐藏对话框
      isDialogShow.value = false
      ElMessage.success('添加品牌成功')
      getTradmarkList() // 刷新品牌列表
    } else {
      ElMessage.error('添加品牌失败')
    }
  } else if (DiaLogMode.value === 'edit') {
    uploadTrademarkForm.value.name = addTrademarkForm.value.name
    uploadTrademarkForm.value.logoUrl = addTrademarkForm.value.logoUrl
    // 调用更新品牌 API
    const res = await reqUpdateTradmark(uploadTrademarkForm.value)
    if (res.code === 200) {
      // 隐藏对话框
      isDialogShow.value = false
      ElMessage.success('更新品牌成功')
      getTradmarkList() // 刷新品牌列表
    } else {
      ElMessage.error('更新品牌失败')
    }
  }
}
// 品牌logo上传前的钩子
const beforeLogoUpload = (rawFile: UploadRawFile) => {
  if (!rawFile.type.includes('image')) {
    ElMessage.error('上传品牌logo必须是图片格式')
    return false
  } else {
    ElMessage.success('上传品牌logo成功')
    return true
  }
}
// logo上传成功后的钩子
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const logoUploadSuccess = (res: uploadLogoImgResponse, file: UploadFile) => {
  if (res.code === 200) {
    addTrademarkForm.value.logoUrl = res.data.logoUrl // 赋值品牌logo URL
  } else {
    ElMessage.error('上传品牌logo失败')
  }
}

defineOptions({ name: 'YunTradmack' })
</script>

<template>
  <div>
    <!-- 品牌列表 -->
    <el-card style="max-width: 100%" shadow="always">
      <!-- 品牌列表标题 -->
      <template #header>
        <div class="card-header">
          <el-button type="primary" @click="handleAdd">添加品牌</el-button>
        </div>
      </template>
      <!-- 品牌列表标题结束 -->

      <!-- 品牌列表表格 -->
      <el-table style="width: 100%" border :data="trademarkList">
        <el-table-column prop="index" label="序号" width="200px" align="center" type="index" />
        <el-table-column prop="name" label="品牌名称" align="center">
          <template #default="{ row }">
            <h3>{{ row.name }}</h3>
          </template>
        </el-table-column>
        <el-table-column prop="logoUrl" label="品牌logo" align="center">
          <template #default="{ row }">
            <div class="logo-container">
              <img :src="row.logoUrl" alt="加载图片失败" class="brand-logo" />
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="operation" label="操作" width="200px" align="center">
          <template #default="{ row }">
            <el-button type="primary" size="small" icon="Edit" @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" size="small" icon="Delete">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 品牌列表表格结束 -->
      <!-- 分页器 -->
      <template #footer>
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[3, 5, 7]"
          size="large"
          :background="true"
          layout="total, sizes, prev, pager, next, ->, jumper"
          :total="total"
          @change="getTradmarkList"
        />
      </template>
      <!-- 分页器结束 -->
    </el-card>
    <!-- 添加商品弹出框 -->
    <el-dialog v-model="isDialogShow" :title="DiaLogMode === 'add' ? '添加品牌' : '编辑品牌'">
      <el-form style="width: 90%">
        <el-form-item label="品牌名称:" label-width="100px">
          <el-input v-model="addTrademarkForm.name" placeholder="请输入品牌名称" />
        </el-form-item>
        <el-form-item label="品牌LOGO:" label-width="100px">
          <el-upload
            class="avatar-uploader"
            action="/api/file/upload/logo"
            :show-file-list="false"
            :before-upload="beforeLogoUpload"
            :on-success="logoUploadSuccess"
          >
            <img v-if="addTrademarkForm.logoUrl" :src="addTrademarkForm.logoUrl" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="primary" @click="cancel">取消</el-button>
        <el-button type="primary" @click="confirm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.card-header {
  display: flex;
  justify-content: flex-end;
}
.logo-container {
  display: flex;
  width: 100%;
  height: 120px;
  justify-content: center;
  align-items: center;
}
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
/* 使用深度选择器来修改第三方组件的样式 */
:deep(.avatar-uploader .el-upload) {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

:deep(.avatar-uploader .el-upload:hover) {
  border-color: var(--el-color-primary);
}

:deep(.el-icon.avatar-uploader-icon) {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
