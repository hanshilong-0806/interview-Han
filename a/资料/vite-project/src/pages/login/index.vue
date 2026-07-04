<script setup lang='ts'>
import { ref } from 'vue'
import { useRouter,useRoute } from 'vue-router';
import request from '../../until/request'
    const username=ref('')
    const password=ref('')
    const router=useRouter()
    const route=useRoute()
    const loginUser=()=>{
        // request({
        //     method:'get',
        //     url:'/login',
        //     params:{
        //         username:username.value,
        //         password:password.value
        //     }
        // }).then(res=>{
        //     console.log(res);
        //     if(res.data.data==="用户名或密码错误"){
        //         alert("用户名或密码错误")
        //     }else{
        //          sessionStorage.setItem('type',res.data.data) 
                 router.push('/layout')
        //     }
        // })
    }
</script>
<template>
<div class='Login'>
    <div class="text">
        <h1>欢迎登录</h1>
        <div class="inpdiv"> 
            <span>用户名：</span>
             <input type="text" v-model="username">
        </div>
        <div class="inpdiv">
            <span>密码：</span>
            <input type="text" v-model="password">
        </div>
        <div class="btndiv">
            <button @click="loginUser">登录</button>
        </div>
    </div>
</div>
</template>

<style scoped>
/*@import url(); 引入公共css类*/
.Login{
    width: 100%;
    height: 100%;

    display: flex;
    justify-content: center;
    align-items: center;
}
.text{
    width: 375px;
    height: 275px;
    background-color: #fff;
}
h1{
   margin: 20px; 
}
.inpdiv{
    width: 100%;
    height: 60px;
}
.inpdiv input{
    height: 30px;
    width: 250px;
}
.inpdiv span{
    width: 78px;
    display: inline-block;
}
.btndiv{
    width: 100%;
    height: 43px;
    text-align: right;
    
}
.btndiv button{
    background-color: #007acc;
    color: #fff;
    border-radius:4px;
    margin-right: 27px;
}
</style>