<script setup lang="ts">
// This starter template is using Vue 3 <script setup> SFCs
// Check out https://vuejs.org/api/sfc-script-setup.html#script-setup
import { ref } from 'vue'
import {routesChild,routerRose} from './router/routes'
import { onBeforeMount, onMounted } from '@vue/runtime-core';
import { useRouter ,useRoute} from 'vue-router';


    const adminRouter=ref([...routerRose])
    const router=useRouter()
    const route=useRoute()
    const routes =ref([...routesChild])
    onBeforeMount(()=>{
     const loginType= sessionStorage.getItem('type')
     const routesShow= sessionStorage.getItem('routes')
     console.log(routesShow);
      if(loginType==='admin'){
            adminRouter.value.forEach(item=>{
                 router.addRoute('layout',item)
                 routes.value.push(item)
            })
            console.log(router.getRoutes());
            
      }else if(loginType==='teacher'){
            const teacherList=adminRouter.value.filter(item=>item.meta?item.meta.type==='teacher':item)
            teacherList.forEach(item=>{
                router.addRoute('layout',item)
                routes.value.push(item)
            })
        
      }else if(loginType ==='student'){
        console.log('student');
        const studentList=  adminRouter.value.filter(item=>item.meta?item.meta.type==='student':item)
        studentList.forEach(item=>{
             router.addRoute('layout',item)
             routes.value.push(item)
        })
      }
      sessionStorage.setItem('routes',JSON.stringify(routes))
     

    })
</script>

<template>
      <div class="App">
        <router-view/>
      </div>
</template>

<style scoped>
  .App{
    width: 100vw;
    height: 100vh;
    display: flex;
  }
  
</style>
