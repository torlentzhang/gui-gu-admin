export const constantRoutes = [
  {
    name: 'yun-login',
    path: '/login',
    component: () => import('@/views/Login/index.vue'),
    meta: { title: '登录', hidden: true },
  },
  {
    name: 'yun-layout',
    path: '/layout',
    component: () => import('@/layout/index.vue'),
    meta: { title: 'layout' },
    children: [
      {
        name: 'yun-home',
        path: 'home',
        component: () => import('@/views/Home/index.vue'),
        meta: { title: '首页' },
      },
      {
        name: 'yun-test',
        path: 'test',
        component: () => import('@/views/Home/index.vue'),
        meta: { title: '测试' },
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
    meta: { title: '404', hidden: true },
  },
  {
    name: 'yun-error',
    path: '/:pathMatch(.*)*',
    redirect: '/404',
  },
]
