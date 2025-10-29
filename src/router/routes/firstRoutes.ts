export const constantRoutes = [
  {
    name: 'yun-login',
    path: '/login',
    component: () => import('@/views/Login/index.vue'),
    meta: { title: '登录' },
  },
  {
    name: 'yun-layout',
    path: '/layout',
    component: () => import('@/layout/index.vue'),
    meta: { title: '首页' },
  },
  {
    path: '/',
    redirect: '/layout',
  },
  {
    name: 'yun-404',
    path: '/404',
    component: () => import('@/views/404/index.vue'),
    meta: { title: '404' },
  },
  {
    name: 'yun-error',
    path: '/:pathMatch(.*)*',
    redirect: '/404',
  },
]
