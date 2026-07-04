<template>
<div class='box'>
    <div class="header">
        <h1>用户信息</h1>
        <el-button type="primary" @click="setGetXinXi" plain>{{isShow?'修改':'保存'}}</el-button>
    </div>
    <div class="touxiang">
         <div class="block">
             <el-avatar :size="150" :src="circleUrl"></el-avatar>
             <div class="upload">
                <Upload ></Upload>
             </div>
         </div>
         
    </div>
  <el-descriptions class="margin-top" title="" :column="2" :size="size" border>
    <el-descriptions-item >
      <template slot="label">
        <i class="el-icon-user"></i>
        用户名
      </template>
      <el-input class="mycenterInputHan" :disabled="isShow"  v-model="username"></el-input>
    </el-descriptions-item>
    <el-descriptions-item >
      <template slot="label">
        <i class="el-icon-user"></i>
        职位
      </template>
      {{$store.state.user.name==='admin'?'董事长':'员工'}}
    </el-descriptions-item>
    <el-descriptions-item>
      <template slot="label">
        <i class="el-icon-mobile-phone"></i>
        手机号
      </template>
       <el-input class="mycenterInputHan" :disabled="isShow"  v-model="userphone"></el-input>
    </el-descriptions-item>
    <el-descriptions-item>
      <template slot="label">
        <i class="el-icon-location-outline"></i>
        所在地
      </template>
       <el-input class="mycenterInputHan" :disabled="isShow" v-model="usersuozaidi"></el-input>
    </el-descriptions-item>
    <el-descriptions-item>
      <template slot="label">
        <i class="el-icon-postcard"></i>
        email
      </template>
      <el-input class="mycenterInputHan" :disabled="isShow" v-model="useremail"></el-input>
    </el-descriptions-item>
    <el-descriptions-item>
      <template slot="label">
        <i class="el-icon-tickets"></i>
        备注
      </template>
      <el-tag size="small">{{$store.state.user.name==='admin'?'超级管理员':'管理员'}}</el-tag>
    </el-descriptions-item>
    <el-descriptions-item>
      <template slot="label">
        <i class="el-icon-office-building"></i>
        公司地址
      </template>
      <el-input class="mycenterInputHan" :disabled="isShow" v-model="userdizhi"></el-input>
    </el-descriptions-item>
  </el-descriptions>

</div>
</template>

<script>
import Upload from './upload.vue'
import {getUserDataHan,setUserDataHan} from '../../../api/han-api'
export default {
//import引入的组件需要注入到对象中才能使用
components: {Upload},
data() {
//这里存放数据
return {
    isShow:true,
    username:'admin',
    userphone:'18511863159',
    usersuozaidi:'北京',
    useremail:'12340277536@qq.com',
    userdizhi:'北京市昌平区沙河镇33号',
    userid:'',
     size: ' ',
    circleUrl: "https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png",
};
},
computed: {},
watch: {},
methods: {
    setGetXinXi(){
        
    if(!this.isShow){
        setUserDataHan({
            username:this.username,
            phoneNum:this.userphone,
            email:this.useremail,
            summary:this.userdizhi,
            idCard:this.usersuozaidi,
            id:this.userid,
            name:this.$store.state.user.name
        })
        this.$message({
          message: '恭喜你，修改成功',
          type: 'success'
        });
    }
    this.isShow=!this.isShow
    }
},
//生命周期 - 创建完成（可以访问当前this实例）
created() {
  console.log(this.$store.state);
    getUserDataHan({
        username:this.$store.state.user.name
    }).then(res=>{
        console.log(res);
        this.username=res.data.username
        this.userphone=res.data.phoneNum
        this.useremail=res.data.email
        this.userdizhi=res.data.summary
        this.usersuozaidi=res.data.idCard
        this.userid=res.data.id
        this.circleUrl=res.data.avatar
    })
},
//生命周期 - 挂载完成（可以访问DOM元素）
mounted() {

},
beforeCreate() {}, //生命周期 - 创建之前
beforeMount() {}, //生命周期 - 挂载之前
beforeUpdate() {}, //生命周期 - 更新之前
updated() {}, //生命周期 - 更新之后
beforeDestroy() {}, //生命周期 - 销毁之前
destroyed() {}, //生命周期 - 销毁完成
activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style scoped>
/*@import url(); 引入公共css类*/
.block{
    width: 200px;
    height: 200px;
    position: relative;
}
.upload{
    position: absolute;
    top: -9%;
    left: -7%;
    opacity: 0;
}
.header{
    width: 100%;
    height: 50px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.box{
   width: 100%;
   height: 100%;
   padding: 20px;
}
.touxiang{
    display: flex;
    justify-content: center;
    align-items: center;
   margin-bottom: 40px;
   margin-top: 20px;

}
</style>
<style>
.el-descriptions :not(.is-bordered) .el-descriptions-item__cell{
    font-size: 20px;
    height: 80px;
    padding: 0px 40px;
}
.mycenterInputHan input{
    background-color: #fff !important;
    color: black !important;
    border: none;
    font-size: 20px;
}
</style>