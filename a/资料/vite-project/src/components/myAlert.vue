<script setup lang="ts">
import { ref } from 'vue'

const props=defineProps<{ itemObj: {name:string;id:number},setIsShow:Function }>()

const guanbi=()=>{
   props.setIsShow(false)
}
</script>
<template>
    <div class="MyAlert">
        <div class="alert">
            <p>姓名：{{itemObj.name}}</p>
            <button @click="guanbi">关闭</button>
        </div>
    </div>
</template>
<style scoped>
    .MyAlert{
        position: fixed;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        background-color: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .alert{
        padding: 20px 0px;
        min-width: 200px;
        min-height: 50px;
        background-color: #fff;
    }
</style>>