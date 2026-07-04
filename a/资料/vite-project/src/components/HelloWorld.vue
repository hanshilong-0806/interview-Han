<script setup lang="ts">
import { ref } from 'vue'
import MyAlert from './myAlert.vue'
defineProps<{ msg: string ,title:string}>()

const count = ref(0)
let inputValue=ref('')
let isShow=ref(false)
const itemObj=ref({name:'',id:0})

let arrList=ref([
  {
    name:'张三',
    id:1
  },
  {
    name:'李四',
    id:2
  },
  {
    name:'王五',
    id:3
  },
  {
    name:'赵六',
    id:4
  },
  
])
const addData=()=>{
   if(inputValue.value===''){
      alert('姓名不可为空！')
   }else{
     arrList.value.push({
      name:inputValue.value,
      id:arrList.value.length==0?1:arrList.value[arrList.value.length-1].id+1
    })
    inputValue.value=''
   }
}
const delData=(index:number)=>{
    arrList.value.splice(index,1)
}
const chakan=(item:{name:string;id:number})=>{
  isShow.value=true
  itemObj.value=item
}
const setIsShow=()=>{
  isShow.value=false
}
</script>

<template>
    <div class="hello-world">
      姓名：<input placeholder="请输入姓名" v-model="inputValue" type="text"/>
    
    <button @click="addData">添加</button>
    <ul>
      <li v-for="(item,index) in arrList" :key="index">
        {{item.id +'、'+item.name}}
        <button @click="delData(index)">删除</button>
        <button @click="chakan(item)">查看</button>
      </li>
      <p v-if="arrList.length<=0">暂无信息</p>
    </ul>
    <MyAlert v-if="isShow" :itemObj="itemObj" :setIsShow="setIsShow"></MyAlert>
    </div>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
.hello-world{
  width: 100%;
  height: 100%;
}
</style>
