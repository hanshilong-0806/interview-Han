<script setup lang="ts">
import HelloWorld from '../../components/HelloWorld.vue'
</script>
<template>
<div class='List'>
    <h1>列表页</h1>
    <HelloWorld msg="Vite + Vue" title="123456" />
</div>
</template>

<style scoped>
/*@import url(); 引入公共css类*/
.List{
        width: 100%;
        height: 100%;
        padding: 20px 10px;
    }
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}

</style>