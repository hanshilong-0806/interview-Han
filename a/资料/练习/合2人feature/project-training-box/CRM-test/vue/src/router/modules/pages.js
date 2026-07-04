import Layout from '@/layout';

export default [
    {
        path: '/statistics',
        component: Layout,
        name: 'statistics',
        hidden: false,
        alwaysShow: true, // will always show the root menu
        meta: {
          id: 'statistics',
          title: '统计报表',
          icon: 'lock',
          // roles: [rules[0]] // you can set roles in root nav
        },
        children: [
          {
            path: 'cheliangchuche',
            component: () => import('@/views/pages/tongji/cheliang'),
            name: 'cheliang',
            meta: {
              id: 'permission1/statistics',
              title: '车辆出车统计',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'jiashiyuan',
            component: () => import('@/views/pages/tongji/jiashiyuan'),
            name: 'jiashiyuan',
            meta: {
              id: 'permission1/statistics',
              title: '驾驶员出车统计',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'bumenchuche',
            component: () => import('@/views/pages/tongji/bumen'),
            name: 'bumen',
            meta: {
              id: 'permission1/statistics',
              title: '部门出车统计',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'cheliangfeiyong',
            component: () => import('@/views/pages/tongji/feiyong'),
            name: 'feiyong',
            meta: {
              id: 'permission1/statistics',
              title: '车辆费用统计',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'youkashiyong',
            component: () => import('@/views/pages/tongji/youka'),
            name: 'youka',
            meta: {
              id: 'permission1/statistics',
              title: '油卡使用统计',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
        ],
    },
    {
        path: '/jichushezhi',
        component: Layout,
        name: 'jichushezhi',
        hidden: false,
        alwaysShow: true, // will always show the root menu
        meta: {
          id: 'jichushezhi',
          title: '基础设置',
          icon: 'lock',
          // roles: [rules[0]] // you can set roles in root nav
        },
        children: [
          {
            path: 'cheduixinxi',
            component: () => import('@/views/pages/jichu/chedui'),
            name: 'chedui',
            meta: {
              id: 'permission1/jichushezhi',
              title: '车队信息',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'youkaxinxi',
            component: () => import('@/views/pages/jichu/youkaxinxi'),
            name: 'youkaxinxi',
            meta: {
              id: 'permission1/jichushezhi',
              title: '油卡信息',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'cheliangxinxi',
            component: () => import('@/views/pages/jichu/cheliangxinxi'),
            name: 'cheliangxinxi',
            meta: {
              id: 'permission1/jichushezhi',
              title: '车辆信息',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'cheliangpeijianxinxi',
            component: () => import('@/views/pages/jichu/cheliangpeijianxinxi'),
            name: 'cheliangpeijianxinxi',
            meta: {
              id: 'permission1/jichushezhi',
              title: '车辆配件信息',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'jiashiyuanxinxi',
            component: () => import('@/views/pages/jichu/jiashiyuanxinxi'),
            name: 'jiashiyuanxinxi',
            meta: {
              id: 'permission1/jichushezhi',
              title: '驾驶员信息',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
        ],
    },
    {
        path: '/yongcheguanli',
        component: Layout,
        name: 'yongcheguanli',
        hidden: false,
        alwaysShow: true, // will always show the root menu
        meta: {
          id: 'yongcheguanli',
          title: '用车管理',
          icon: 'lock',
          // roles: [rules[0]] // you can set roles in root nav
        },
        children: [
          {
            path: 'yongcheshenqingdan',
            component: () => import('@/views/pages/yongcheguanli/yongcheshenqingdan'),
            name: 'yongcheshenqingdan',
            meta: {
              id: 'permission1/yongcheguanli',
              title: '用车申请单',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'yongchejilu',
            component: () => import('@/views/pages/yongcheguanli/yongchejilu'),
            name: 'yongchejilu',
            meta: {
              id: 'permission1/yongcheguanli',
              title: '用车申请记录',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },


        ],
    },
    {
        path: '/jiayouguanli',
        component: Layout,
        name: 'jiayouguanli',
        hidden: false,
        alwaysShow: true, // will always show the root menu
        meta: {
          id: 'jiayouguanli',
          title: '加油管理',
          icon: 'lock',
          // roles: [rules[0]] // you can set roles in root nav
        },
        children: [
          {
            path: 'youkachongzhi',
            component: () => import('@/views/pages/jiayouguanli/youkachongzhi'),
            name: 'youkachongzhi',
            meta: {
              id: 'permission1/jiayouguanli',
              title: '油卡充值',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'cheliangjiayoudengji',
            component: () => import('@/views/pages/jiayouguanli/cheliangjiayoudengji'),
            name: 'cheliangjiayoudengji',
            meta: {
              id: 'permission1/jiayouguanli',
              title: '车辆加油登记',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'youkachongzhijilu',
            component: () => import('@/views/pages/jiayouguanli/youkachongzhijilu'),
            name: 'youkachongzhijilu',
            meta: {
              id: 'permission1/jiayouguanli',
              title: '油卡充值记录',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'chelaingjiayoujilu',
            component: () => import('@/views/pages/jiayouguanli/cheliangjiayoujilu'),
            name: 'cheliangjiayoujilu',
            meta: {
              id: 'permission1/jiayouguanli',
              title: '车辆加油记录',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },

        ],
    },
    {
        path: '/weixiubaoyang',
        component: Layout,
        name: 'weixiubaoyang',
        hidden: false,
        alwaysShow: true, // will always show the root menu
        meta: {
          id: 'weixiubaoyang',
          title: '维修保养',
          icon: 'lock',
          // roles: [rules[0]] // you can set roles in root nav
        },
        children: [
          {
            path: 'chelaingweibaooshenqing',
            component: () => import('@/views/pages/weixiubaoyang/chelaingweibaooshenqing'),
            name: 'chelaingweibaooshenqing',
            meta: {
              id: 'permission1/weixiubaoyang',
              title: '车辆维保申请',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'weixiubaoyang',
            component: () => import('@/views/pages/weixiubaoyang/cheliangweibaojilu'),
            name: 'cheliangweibaojilu',
            meta: {
              id: 'permission1/weixiubaoyang',
              title: '车辆维保记录',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },

          
        ],
    },
    {
        path: '/nianjianguanli',
        component: Layout,
        name: 'nianjianguanli',
        hidden: false,
        alwaysShow: true, // will always show the root menu
        meta: {
          id: 'nianjianguanli',
          title: '年检管理',
          icon: 'lock',
          // roles: [rules[0]] // you can set roles in root nav
        },
        children: [
          {
            path: 'nianjiandengji',
            component: () => import('@/views/pages/nianjianguanli/nianjiandengji'),
            name: 'nianjiandengji',
            meta: {
              id: 'permission1/nianjianguanli',
              title: '车辆年检登记',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'nianjianjilu',
            component: () => import('@/views/pages/nianjianguanli/nianjianjilu'),
            name: 'nianjianjilu',
            meta: {
              id: 'permission1/nianjianguanli',
              title: '车辆年检记录',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },

          
        ],
    },
    {
        path: '/baoxianguanli',
        component: Layout,
        name: 'baoxianguanli',
        hidden: false,
        alwaysShow: true, // will always show the root menu
        meta: {
          id: 'baoxianguanli',
          title: '保险管理',
          icon: 'lock',
          // roles: [rules[0]] // you can set roles in root nav
        },
        children: [
          {
            path: 'baoxiandengji',
            component: () => import('@/views/pages/baoxianguanli/baoxiandengji'),
            name: 'baoxiandengji',
            meta: {
              id: 'permission1/baoxianguanli',
              title: '车辆保险登记',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'baoxianjilu',
            component: () => import('@/views/pages/baoxianguanli/baoxianjilu'),
            name: 'baoxianjilu',
            meta: {
              id: 'permission1/baoxianguanli',
              title: '车辆保险记录',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },

          
        ],
    },
    {
        path: '/weizhang',
        component: Layout,
        name: 'weizhang',
        hidden: false,
        alwaysShow: true, // will always show the root menu
        meta: {
          id: 'weizhang',
          title: '违章管理',
          icon: 'lock',
          // roles: [rules[0]] // you can set roles in root nav
        },
        children: [
          {
            path: 'weizhangdengji',
            component: () => import('@/views/pages/weizhang/weizhangdengji'),
            name: 'weizhangdengji',
            meta: {
              id: 'permission1/weizhang',
              title: '车辆违章登记',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'weizhangjilu',
            component: () => import('@/views/pages/weizhang/weizhangjilu'),
            name: 'weizhangjilu',
            meta: {
              id: 'permission1/weizhang',
              title: '车辆违章记录',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'weizhangtongji',
            component: () => import('@/views/pages/weizhang/weizhangtongji'),
            name: 'weizhangtongji',
            meta: {
              id: 'permission1/weizhang',
              title: '车辆违章统计',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          
        ],
    },
    {
        path: '/shigu',
        component: Layout,
        name: 'shigu',
        hidden: false,
        alwaysShow: true, // will always show the root menu
        meta: {
          id: 'shigu',
          title: '事故管理',
          icon: 'lock',
          // roles: [rules[0]] // you can set roles in root nav
        },
        children: [
          {
            path: 'shigudengji',
            component: () => import('@/views/pages/shigu/shigudengji'),
            name: 'shigudengji',
            meta: {
              id: 'permission1/shigu',
              title: '车辆事故登记',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'shigujilu',
            component: () => import('@/views/pages/shigu/shigujilu'),
            name: 'shigujilu',
            meta: {
              id: 'permission1/shigu',
              title: '车辆事故记录',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          {
            path: 'shigutongji',
            component: () => import('@/views/pages/shigu/shigutongji'),
            name: 'shigutongji',
            meta: {
              id: 'permission1/shigu',
              title: '车辆事故统计',
              icon: 'lock',
              // roles: [rules[0]] // you can set roles in root nav
            },
          },
          
        ],
    },
]
