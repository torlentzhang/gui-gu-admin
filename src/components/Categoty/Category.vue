<script lang="ts" setup>
defineOptions({ name: 'YunCategory' })
</script>

<template>
  <el-card>
    <el-form :inline="true">
      <el-form-item label="一级分类:">
        <el-select style="width: 200px">
          <el-option label="手机" value="手机"></el-option>
          <el-option label="手机" value="手机"></el-option>
          <el-option label="手机" value="手机"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="二级分类:">
        <el-select style="width: 200px">
          <el-option label="手机" value="手机"></el-option>
          <el-option label="手机" value="手机"></el-option>
          <el-option label="手机" value="手机"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="三级分类:">
        <el-select style="width: 200px">
          <el-option label="手机" value="手机"></el-option>
          <el-option label="手机" value="手机"></el-option>
          <el-option label="手机" value="手机"></el-option>
        </el-select>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<style scoped></style>
