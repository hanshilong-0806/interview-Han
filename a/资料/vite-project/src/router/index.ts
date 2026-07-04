import {createRouter,createWebHistory,RouteRecordRaw} from 'vue-router'
import routes from './routes'

// 配置路由
const router = createRouter({
    history:createWebHistory(), // 路由模式
    routes  // 路由信息
})


export default router
