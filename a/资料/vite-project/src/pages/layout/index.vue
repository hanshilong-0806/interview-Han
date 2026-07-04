<script setup lang='ts'>
import { ref } from 'vue'
import {routesChild,routerRose} from '../../router/routes'
import { onBeforeMount, onMounted } from '@vue/runtime-core';
import { useRouter ,useRoute} from 'vue-router';


    const adminRouter=ref([...routerRose])
    const router=useRouter()
    const route=useRoute()
    const routes =ref([...routerRose])
    onBeforeMount(()=>{
      const aa=sessionStorage.getItem('routes')
      routes.value=[...JSON.parse(aa===null?'{}':aa)._value]
      
    })
    const reLogin=()=>{
        sessionStorage.removeItem('type')
        sessionStorage.removeItem('routes')
         router.push('/login')
         routes.value=[...routerRose]
    }
</script>
<template>
  <div class="Layout">
    
    <div class="router-list-div">
        <router-link v-for="(item) in routes" :key="item.path" :to="item.path" v-slot="{isActive}">
            <li :class="{'active':isActive}">{{item.name}}</li>
        </router-link>
    </div>
    <div class="routes-view-div">
      <button @click="reLogin">退出登录</button>
      <router-view/>
    </div>
  </div>
</template>

<style scoped>
/*@import url(); 引入公共css类*/
  .Layout{
    width: 100vw;
    height: 100vh;
    display: flex;
  }
  .active{
    background-color: aliceblue;
  }
  .router-list-div{
    padding: 20px 0px;
    width: 120px;
    height: 100%;
  }
  .routes-view-div{
    flex: 1;
  }
</style>