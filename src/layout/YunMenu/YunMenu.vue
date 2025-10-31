<script lang="ts" setup>
import type { RouteRecordRaw } from 'vue-router' // 路由类型
const { routesArray } = defineProps<{ routesArray: RouteRecordRaw[] }>()
defineOptions({ name: 'YunMenu' })
const routes = routesArray.filter((route) => route.meta) // 过滤掉没有meta的路由
</script>

<template>
  <template v-for="route in routes" :key="route.path">
    <!-- 没有子路由 -->
    <template v-if="!route.children">
      <el-menu-item :index="route.path" v-if="!route.meta?.hidden">
        <template #title>
          <el-icon>
            <component :is="route.meta?.icon"></component>
          </el-icon>
          <span>{{ route.meta?.title }}</span>
        </template>
      </el-menu-item>
    </template>
    <!-- 子路由只有一个 -->
    <template v-else-if="route.children && route.children.length === 1">
      <el-menu-item :index="route.children[0]!.path" v-if="!route.children[0]!.meta?.hidden">
        <template #title>
          <el-icon>
            <component :is="route.children[0]!.meta?.icon"></component>
          </el-icon>
          <span>{{ route.children[0]!.meta?.title }}</span>
        </template>
      </el-menu-item>
    </template>
    <!-- 子路由大于一个 -->
    <el-sub-menu v-else-if="route.children && route.children.length > 1" :index="route.path">
      <template #title>
        <el-icon>
          <component :is="route.meta?.icon"></component>
        </el-icon>
        <span>{{ route.meta?.title }}</span>
      </template>
      <YunMenu :routesArray="route.children"></YunMenu>
    </el-sub-menu>
  </template>
</template>

<style scoped></style>
