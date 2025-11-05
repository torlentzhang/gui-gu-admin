export const constantRoutes = [
  {
    name: 'yun-login',
    path: '/login',
    component: () => import('@/views/Login/index.vue'),
    meta: { title: '登录', hidden: true, icon: 'Plus' },
  },
  {
    name: 'yun-layout',
    path: '/layout',
    component: () => import('@/layout/index.vue'),
    meta: { title: '' },
    redirect: '/layout/home',
    children: [
      {
        name: 'yun-home',
        path: '/layout/home',
        component: () => import('@/views/Home/index.vue'),
        meta: { title: '首页', icon: 'House' },
      },
    ],
  },
  {
    path: '/',
    redirect: '/layout',
  },
  {
    name: 'yun-404',
    path: '/404',
    component: () => import('@/views/404/index.vue'),
    meta: { title: '404', hidden: true, icon: 'Close' },
  },
  {
    name: 'yun-error',
    path: '/:pathMatch(.*)*',
    redirect: '/404',
  },
  {
    name: 'yun-screen',
    path: '/screen',
    component: () => import('@/views/screen/index.vue'),
    meta: { title: '数据大屏', icon: 'DataLine' },
  },
  {
    name: 'yun-acl',
    path: '/acl',
    component: () => import('@/layout/index.vue'),
    meta: { title: '权限管理', icon: 'Setting' },
    redirect: '/acl/permission',
    children: [
      {
        name: 'yun-permission',
        path: '/acl/permission',
        component: () => import('@/views/acl/permission/index.vue'),
        meta: { title: '菜单管理', icon: 'Menu' },
      },
      {
        name: 'yun-role',
        path: '/acl/role',
        component: () => import('@/views/acl/role/index.vue'),
        meta: { title: '角色管理', icon: 'Avatar' },
      },
      {
        name: 'yun-user',
        path: '/acl/user',
        component: () => import('@/views/acl/user/index.vue'),
        meta: { title: '用户管理', icon: 'User' },
      },
    ],
  },
  {
    name: 'yun-product',
    path: '/product',
    component: () => import('@/layout/index.vue'),
    meta: { title: '商品管理', icon: 'Goods' },
    redirect: '/product/attr',
    children: [
      {
        name: 'yun-attr',
        path: '/product/attr',
        component: () => import('@/views/product/attr/index.vue'),
        meta: { title: '属性管理', icon: 'Coin' },
      },
      {
        name: 'yun-sku',
        path: '/product/sku',
        component: () => import('@/views/product/sku/index.vue'),
        meta: { title: 'SKU管理', icon: 'Grid' },
      },
      {
        name: 'yun-spu',
        path: '/product/spu',
        component: () => import('@/views/product/spu/index.vue'),
        meta: { title: 'SPU管理', icon: 'Grid' },
      },
      {
        name: 'yun-tradmark',
        path: '/product/tradmark',
        component: () => import('@/views/product/tradmark/index.vue'),
        meta: { title: '品牌管理', icon: 'Medal' },
      },
    ],
  },
]
