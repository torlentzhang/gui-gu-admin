<script lang="ts" setup>
import { ref, reactive, useTemplateRef } from 'vue'
import { onMounted } from 'vue'
import { ElMessage } from 'element-plus'
// 引入品牌相关API
import {
  reqGetTradmarkListByPage,
  reqAddTradmark,
  reqUpdateTradmark,
  reqDeleteTradmark,
} from '@/api/product/tradmark'
// 类型引入
import type {
  Trademark,
  AddTrademarkRequest,
  UpdateTrademarkRequest,
  AddTrademarkResponse,
  UpdateTrademarkResponse,
} from '@/types/product/tradmark'
import type { UploadRawFile, FormRules, FormItemRule, ElForm } from 'element-plus'
import type { UploadImgResponse } from '@/types/file'

// 分页相关状态
const pagination = reactive({
  currentPage: 1, // 当前页码
  pageSize: 3, // 每页显示数量
  total: 0, // 总记录数
})
// 品牌列表数据
const trademarkList = ref<Trademark[]>([])
// 对话框状态管理
const dialogState = reactive({
  isVisible: false, // 对话框是否可见
  mode: '' as 'add' | 'edit', // 对话框模式：添加或编辑
  currentBrandId: -1, // 当前操作的品牌ID
})
// 表单数据 - 统一管理
const dialogFormData = ref<AddTrademarkRequest>({
  name: '', // 品牌名称
  logoUrl: '', // 品牌logo URL
})
// 表单实例
const formRef = useTemplateRef<InstanceType<typeof ElForm>>('formRef')

// 组件挂载时自动加载数据
onMounted(async () => {
  await getTradmarkList()
})

// 获取品牌列表数据函数
const getTradmarkList = async () => {
  const res = await reqGetTradmarkListByPage(pagination.currentPage, pagination.pageSize)
  if (res.code === 200) {
    pagination.total = res.data.total
    trademarkList.value = res.data.records
  } else {
    ElMessage.error(res?.message || '获取品牌列表失败')
  }
}
// 处理编辑操作
const handleEdit = (row: Trademark) => {
  dialogState.mode = 'edit'
  dialogState.isVisible = true
  dialogState.currentBrandId = row.id
  // 设置表单数据
  dialogFormData.value = {
    name: row.name,
    logoUrl: row.logoUrl,
  }
}
// 处理添加操作
const handleAdd = () => {
  dialogState.mode = 'add' // 设置对话框模式为添加
  dialogState.isVisible = true // 显示对话框
  dialogState.currentBrandId = -1 // 重置当前品牌ID
  dialogFormData.value = { name: '', logoUrl: '' } // 重置表单数据
  formRef.value?.clearValidate() // 清空表单校验状态
}
// 处理删除操作
const handleDelete = async (id: number) => {
  const res = await reqDeleteTradmark(id)
  if (res.code === 200) {
    ElMessage.success('删除品牌成功')
    await getTradmarkList() // 刷新品牌列表
  } else {
    ElMessage.error(res?.message || '删除品牌失败')
  }
}
// 取消操作
const cancel = () => {
  dialogState.isVisible = false
}
// 确认操作 - 处理添加或更新
const confirm = async () => {
  // 校验表单数据
  if (!formRef.value) return
  await formRef.value.validate()
  try {
    let result: AddTrademarkResponse | UpdateTrademarkResponse // 定义结果类型
    const operation = dialogState.mode // 获取对话框模式
    // 根据mode判断是添加还是更新
    if (operation === 'add') {
      result = await reqAddTradmark(dialogFormData.value)
      if (result.code === 200) {
        dialogState.isVisible = false // 操作成功后关闭对话框
        await getTradmarkList() // 刷新品牌列表
        ElMessage.success('添加品牌成功')
      } else {
        ElMessage.error(result?.message || '添加品牌失败')
      }
    } else if (operation === 'edit') {
      // 更新的数据
      const updateData: UpdateTrademarkRequest = {
        ...dialogFormData.value,
        id: dialogState.currentBrandId,
      }
      result = await reqUpdateTradmark(updateData)
      if (result.code === 200) {
        dialogState.isVisible = false // 操作成功后关闭对话框
        await getTradmarkList() // 刷新品牌列表
        ElMessage.success('更新品牌成功')
      } else {
        ElMessage.error(result?.message || '更新品牌失败')
      }
    }
  } catch {
    ElMessage.error('操作时发生错误')
  }
}
// 品牌logo上传前的钩子
const beforeLogoUpload = (rawFile: UploadRawFile) => {
  let isValid = true
  if (!rawFile.type.includes('image')) {
    isValid = false
    ElMessage.error('上传品牌logo必须是图片格式')
  }
  if (rawFile.size > 1024 * 1024 * 4) {
    ElMessage.error('上传品牌logo大小不能超过4MB')
    isValid = false
  }
  return isValid
}

// logo上传成功后的钩子
const logoUploadSuccess = (res: UploadImgResponse) => {
  if (res.code === 200) {
    dialogFormData.value.logoUrl = res.data.imgUrl
    formRef.value?.clearValidate('logoUrl')
  } else {
    ElMessage.error(res.message || '上传品牌logo失败')
  }
}

// 对name属性进行验证
const validateName: FormItemRule['validator'] = (_, value, callback) => {
  if (!value || value.trim() === '') {
    callback(new Error('品牌名称不能为空'))
  } else {
    callback() // 验证通过
  }
}
// 对logoUrl属性进行验证
const validateLogoUrl: FormItemRule['validator'] = (_, value, callback) => {
  if (!value || value.trim() === '') {
    callback(new Error('品牌logo不能为空'))
  } else {
    callback() // 验证通过
  }
}
// 定义表单验证规则
const validateRules = reactive<FormRules<typeof dialogFormData.value>>({
  name: [{ required: true, validator: validateName, trigger: ['blur'] }],
  logoUrl: [{ required: true, validator: validateLogoUrl }],
})

defineOptions({ name: 'YunTrademark' })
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
            <el-button type="primary" size="small" icon="Edit" @click="handleEdit(row)">
              编辑
            </el-button>
            <!-- 删除品牌确认弹窗 -->
            <el-popconfirm
              placement="bottom"
              :width="200"
              icon="Delete"
              :title="`确定删除品牌${row.name}吗？`"
              @confirm="handleDelete(row.id)"
            >
              <template #reference>
                <el-button icon="Delete" type="danger" size="small">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <!-- 品牌列表表格结束 -->
      <!-- 分页器 -->
      <template #footer>
        <el-pagination
          v-model:current-page="pagination.currentPage"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[3, 5, 7]"
          size="large"
          :background="true"
          layout="total, sizes, prev, pager, next, ->, jumper"
          :total="pagination.total"
          @change="getTradmarkList"
        />
      </template>
      <!-- 分页器结束 -->
    </el-card>
    <!-- 品牌编辑对话框 -->
    <el-dialog
      v-model="dialogState.isVisible"
      :title="dialogState.mode === 'add' ? '添加品牌' : '编辑品牌'"
    >
      <el-form style="width: 90%" :model="dialogFormData" :rules="validateRules" ref="formRef">
        <el-form-item label="品牌名称:" label-width="100px" prop="name">
          <el-input v-model="dialogFormData.name" placeholder="请输入品牌名称" />
        </el-form-item>
        <el-form-item label="品牌LOGO:" label-width="100px" prop="logoUrl">
          <el-upload
            class="avatar-uploader"
            action="/api/file/upload/image"
            :show-file-list="false"
            :before-upload="beforeLogoUpload"
            :on-success="logoUploadSuccess"
          >
            <img v-if="dialogFormData.logoUrl" :src="dialogFormData.logoUrl" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="cancel">取消</el-button>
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
