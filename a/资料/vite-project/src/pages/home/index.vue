<script setup lang="ts">
</script>
<template>
<div class='Home'>
    <h1>首页</h1>
    <a href="https://vitejs.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
      <h3>Vite</h3>
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="../../assets/vue.svg" class="logo vue" alt="Vue logo" />
      <h3>Vue</h3>
    </a>
</div>
</template>

<style scoped>
/*@import url(); 引入公共css类*/
    .Home{
        width: 100%;
        height: 100%;
        padding: 20px 10px;
    }
    a{
      display: inline-block;
      width: 100px;
      height: 100px;
      margin: 100px 30px;
    }
    img{
      width: 100px;
      height: 100px;
    }
</style>