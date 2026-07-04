import {RouteRecordRaw} from 'vue-router'

const Layout =() =>import('../pages/layout/index.vue')
const Login =() =>import('../pages/login/index.vue')
const Home =() =>import('../pages/home/index.vue')
const List =() =>import('../pages/list/index.vue')
const MyCenter =() =>import('../pages/my-center/index.vue')

const TeacherOne=()=>import('../pages/teacher/teacher-one/teacher-one.vue')
const TeacherTwo=()=>import('../pages/teacher/teacher-two/teacher-two.vue')
const TeacherThree=()=>import('../pages/teacher/teacher-three/teacher-three.vue')
const StudentOne=()=>import('../pages/student/student-one/student-one.vue')
const StudentTwo=()=>import('../pages/student/student-two/student-two.vue')
const StudentThree=()=>import('../pages/student/student-three/student-three.vue')

export const routerRose:Array<RouteRecordRaw>=[
    {
        path:'/layout/teacherOne',
        name:'教师页一',
        component:TeacherOne,
        meta:{
            type:'teacher'
        }
    },
    {
        path:'/layout/teacherTwo',
        name:'教师页二',
        component:TeacherTwo,
        meta:{
            type:'teacher'
        }
    },
    {
        path:'/layout/teacherThree',
        name:'教师页三',
        component:TeacherThree,
        meta:{
            type:'teacher'
        }
    },
    {
        path:'/layout/studentOne',
        name:'学生页一',
        component:StudentOne,
        meta:{
            type:'student'
        }
    },
    {
        path:'/layout/studentTwo',
        name:'学生页二',
        component:StudentTwo,
        meta:{
            type:'student'
        }
    },
    {
        path:'/layout/studentThree',
        name:'学生页三',
        component:StudentThree,
        meta:{
            type:'student'
        }
    }
]
// 路由信息
export const routesChild:Array<RouteRecordRaw>=[
    {
        path:'/layout/home',
        name:'首页',
        component:Home
    },
    {
        path:'/layout/list',
        name:'列表页',
        component:List
    },
    {
        path:'/layout/myCenter',
        name:'个人中心',
        component:MyCenter
    }
]

const routes:Array<RouteRecordRaw>=[
    {
        path:'/',
        name:'',
        redirect:'/login',
    },
    {
        path:'/login',
        name:'登录页',
        component:Login
    },
    {
        path:'/layout',
        name:'layout',
        redirect:'/layout/home',
        component:Layout,
        children:routesChild
    },

   
]

export default routes