<script setup  lang="ts">
    import { ref } from 'vue'
    import {useRoute,useRouter} from 'vue-router'



</script>
<template>
<div class='My'>
    <h1>个人中心</h1>
    <input type="text" v-focus>
    <button v-debounce="4000">防抖</button>
</div>
</template>

<style scoped>
/*@import url(); 引入公共css类*/
    .My{
        width: 100%;
        height: 100%;
        padding: 20px 10px;
    }
</style>