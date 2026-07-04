<template>
<div class='box'>
    <el-dialog
  title="信息修改"
  :visible.sync="$parent.centerDialogVisible"
  width="35%"
  center>
        <el-form :model="$parent.ruleForm" status-icon :rules="$parent.rules" ref="ruleForm" label-width="130px"    class="demo-ruleForm">
            <el-form-item label="用户名：" prop="username">
                <el-input
                    class="myinput"
                    ref="username"
                    v-model="$parent.ruleForm.username"
                    placeholder="请输入用户名"
                    type="text"
                    tabindex="1"
                    autocomplete="on"
                />
            </el-form-item>
            <el-form-item label="密码：" prop="pass">
                 <el-popover
                    placement="top-start"
                    title="重置密码"
                    width="200"
                    trigger="hover"
                    content="密码将重置为原始默认密码。">
                    <el-button  slot="reference" @click="chongzhimima" type="info" plain  size="medium" >重置密码</el-button>
                </el-popover> 
            </el-form-item>
            <el-form-item label="手机号：" prop="phone">
                <el-input class="myinput" placeholder="请输入手机号" v-model.number="$parent.ruleForm.phone"></el-input>
            </el-form-item>
            <el-form-item label="Email：" prop="email">
                    <el-input
                        class="myinput"
                          ref="username"
                          v-model="$parent.ruleForm.email"
                          placeholder="请填写邮箱"
                          type="text"
                          tabindex="1"
                          autocomplete="on"
                    />
            </el-form-item>
            <el-form-item label="地址：" prop="dizhi">
                <el-input class="myinput" ref="dizhi"
                    v-model="$parent.ruleForm.dizhi"
                    placeholder="地址"
                    type="text"
                    tabindex="1"
                    autocomplete="on"
                />
            </el-form-item>
            <el-form-item label="创建时间：" prop="dizhi">
                <span>{{$parent.ruleForm.createTime}}</span>
            </el-form-item>
            <el-form-item label="最后修改时间：" prop="dizhi">
                <span>{{$parent.ruleForm.updateTime}}</span>
            </el-form-item>
        </el-form>
  <span slot="footer" class="dialog-footer">
    <el-button class="hanbuttonAlertxiugai" @click="$parent.centerDialogVisible = false">取 消</el-button>
    <el-button type="primary" @click="xiugaiUser">确 定</el-button>
  </span>
</el-dialog>
</div>
</template>

<script>
import {setuserHanobjfu}from './../../../../api/han-api'
export default {
//import引入的组件需要注入到对象中才能使用
components: {},
data() {
//这里存放数据

return {
        formLabelWidth: '120px'
};
},
computed: {},
watch: {},
methods: {
        open() {
        this.$confirm('此操作将重置该管理员密码, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
            setuserHanobjfu({
                ...this.$parent.ruleForm,
                xiugaitype:'chongzhimima'
            })
          this.$message({
            type: 'success',
            message: '重置成功!'
          });
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消重置'
          });          
        });
      },
    chongzhimima(){
        this.open()
    },
    xiugaiUser(){
        this.$parent.centerDialogVisible = false
        console.log(this.$parent.ruleForm);
        setuserHanobjfu({
            ...this.$parent.ruleForm,
            xiugaitype:'xiugai'
        }).then(res=>{
            console.log(res);
             this.$parent.tableData=res.data.filter(item=>item.username!=='admin')
        })
    }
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
.hanbuttonAlertxiugai{
  margin-left: 70%;
}
</style>