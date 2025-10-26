export const constantRoutes = [
  {
    name: 'yun-login',
    path: '/login',
    component: () => import('@/views/Login/index.vue'),
    meta: { title: '登录' },
  },
  {
    name: 'yun-home',
    path: '/home',
    component: () => import('@/views/Home/index.vue'),
    meta: { title: '首页' },
  },
  {
    path: '/',
    redirect: '/home',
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
