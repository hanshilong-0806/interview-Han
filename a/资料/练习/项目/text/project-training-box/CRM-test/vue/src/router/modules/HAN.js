import Layout from '@/layout';

export default [
    {
        path: '/logging',
        component: Layout,
        name: 'logging',
        hidden: false,
        alwaysShow: true, // will always show the root menu
        meta: {
          id: 'logging',
          title: '日志管理',
          icon: 'lock',
          // roles: [rules[0]] // you can set roles in root nav
        },
        children: [
          {
            path: 'loginLog',
            component: () => import('@/views/han/logging/login-log'),
            name: 'login',
            meta: {
              id: 'permission1/logging',
              title: '登陆日志',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'operationLog',
            component: () => import('@/views/han/logging/operation-log'),
            name: 'operation',
            meta: {
              id: 'permission1/logging',
              title: '操作日志',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
        ],
      },
      {
        path: '/my',
        component: Layout,
        name: 'mycenter',
        hidden: false,
        alwaysShow: true, // will always show the root menu
        meta: {
          id: 'mycenter',
          title: '个人中心',
          icon: 'lock',
          // roles: [rules[0]] // you can set roles in root nav
        },
        children: [
          {
            path: 'mycenter',
            component:  () => import('@/views/han/my-center'),
            name: 'center',
            meta: {
              id: 'permission1/mycenter',
              title: '个人信息',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'xinxizhongxin',
            component:  () => import('@/views/han/my-center/xinxizhongnxin'),
            name: 'xinxizhongnxin',
            meta: {
              id: 'permission1/mycenterhan',
              title: '管理员信息',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
        ],
      },
      {
        path: '/my',
        component: Layout,
        name: 'putong',
        hidden: false,
        alwaysShow: true, // will always show the root menu
        meta: {
          id: 'putong',
          title: '个人中心',
          icon: 'lock',
          // roles: [rules[0]] // you can set roles in root nav
        },
        children: [
          {
            path: 'mycenter',
            component:  () => import('@/views/han/my-center'),
            name: 'putong',
            meta: {
              id: 'permission1/putong',
              title: '个人信息',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
        ],
      },
]