<!--
 * @Author: 陈苏闽 453690558@qq.com
 * @Date: 2022-06-15 18:01:41
 * @LastEditors: 陈苏闽 453690558@qq.com
 * @LastEditTime: 2022-06-15 18:28:15
 * @FilePath: \project-training-box\CRM-test\vue\src\views\han\logging\alert\alerthanlog.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
<div class='box'>
    <el-dialog
        title="登录详情"
        :visible.sync="$parent.centerDialogVisible"
        width="30%"
        center>
            <el-form ref="ruleForm" label-width="150px"    class="demo-ruleForm">
                <el-form-item label="登录人员：" prop="username">
                    <span class="hanspan">{{$parent.alertData.username}}</span>
                </el-form-item>
                <el-form-item label="登录人员手机号：" prop="pass">
                    <span class="hanspan">{{$parent.alertData.userphone}}</span>
                </el-form-item>
                <el-form-item label="登录时间：" prop="phone">
                    <span class="hanspan">{{$parent.alertData.starttime}}</span>
                </el-form-item>
                <el-form-item label="下线时间：" prop="phone">
                    <span class="hanspan">{{$parent.alertData.endtime}}</span>
                </el-form-item>
                <el-form-item label="管理员id：" prop="phone">
                    <span class="hanspan">{{$parent.alertData.userid}}</span>
                </el-form-item>
                <el-form-item label="备注：" prop="phone">
                    <span class="hanspan">{{$parent.alertData.usertype==1?'超级管理员':'管理员'}}</span>
                </el-form-item>
        </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button type="primary" class="hanbuttonAlert" @click="$parent.centerDialogVisible = false">确 定</el-button>
            </span>
    </el-dialog>
</div>
</template>

<script>
export default {
//import引入的组件需要注入到对象中才能使用
components: {},
data() {
//这里存放数据
return {

};
},
computed: {},
watch: {},
methods: {

},
//生命周期 - 创建完成（可以访问当前this实例）
created() {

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
.hanspan{
    width: 100%;
    height: 36px;
    font-size: 18px;
    padding: 0px 10px;
    display: inline-block;
    background-color: #faf7f7;
}
</style>
<style >
.el-dialog__header{
    background-color: #409EFF;
}
.el-dialog__title{
    color: #fff;
    font-size: 20px;
}
.hanbuttonAlert{
  margin-left: 80% ;
}
.el-dialog__body{
  padding-bottom: 0 !important;
}
</style>