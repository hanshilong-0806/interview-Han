<template>
<div class='box'>
    <el-dialog title="管理员信息" :visible.sync="$parent.dialogFormVisible"  width="35%"
  center>
        <el-form :model="ruleForm" status-icon :rules="rules" ref="ruleForm" label-width="100px"    class="demo-ruleForm">
        <el-form-item label="用户名：" prop="username">
            <el-input
                class="myinput"
                  ref="username"
                  v-model="ruleForm.username"
                  placeholder="请输入用户名"
                  type="text"
                  tabindex="1"
                  autocomplete="on"
            />
      </el-form-item>
        <el-form-item label="密码：" prop="pass">
            <el-input class="myinput" type="password" placeholder="请输入密码" v-model="ruleForm.pass" autocomplete="off"></el-input>
        </el-form-item>
            <el-form-item label="手机号：" prop="phone">
                <el-input class="myinput" placeholder="请输入手机号" v-model.number="ruleForm.phone"></el-input>
            </el-form-item>
            <el-form-item label="Email：" prop="email">
                    <el-input
                        class="myinput"
                          ref="username"
                          v-model="ruleForm.email"
                          placeholder="请填写邮箱"
                          type="text"
                          tabindex="1"
                          autocomplete="on"
                    />
            </el-form-item>

        </el-form>
        <div slot="footer" class="dialog-footer">
            <el-button class="hanbuttonAlertxiugai" @click="$parent.dialogFormVisible = false">取 消</el-button>
            <el-button type="primary" @click="adduserhanobj">确 定</el-button>
        </div>
    </el-dialog>
</div>
</template>

<script>
import {adduserHanobjfu} from '../../../../api/han-api'
export default {
//import引入的组件需要注入到对象中才能使用
components: {},
data() {
//这里存放数据
      var username = (rule, value, callback) => {
        if (value === '') {
          callback(new Error('用户名不能为空'));
        }else if(value.length<5){
          callback(new Error('用户名最少5位'));
        }  else {
          callback();
        }
      };
      var checkPhone = (rule, value, callback) => {
        if (!value) {
          return callback(new Error('手机号不能为空'));
        }
        setTimeout(() => {
          if (!Number.isInteger(value)) {
            callback(new Error('请输入正确手机号'));
          } else {
            if (value < 11) {
              callback(new Error('请输入正确手机号'));
            } else {
              callback();
            }
          }
        }, 1000);
      };
      var validatePass = (rule, value, callback) => {
        if (value === '') {
          callback(new Error('请输入密码'));
        }else if(value.length<6){
          callback(new Error('密码最少6位'));
        } else {
          if (this.ruleForm.checkPass !== '') {
            this.$refs.ruleForm.validateField('checkPass');
          }
          callback();
        }
      };
      var validateemail = (rule, value, callback) => {
        if (value === '') {
          callback(new Error('请填写邮箱'));
        } else {
          callback();
        }
      };
return {
        ruleForm: {
          pass: '',
          phone: '',
          username:'',
          email:'',
        },
        rules: {
          username: [
            { validator: username, trigger: 'blur' }
          ],
          pass: [
            { validator: validatePass, trigger: 'blur' }
          ],
          phone: [
            { validator: checkPhone, trigger: 'blur' }
          ],
          email: [
            { validator: validateemail, trigger: 'blur' }
          ]
        },
        formLabelWidth: '120px'
};
},
computed: {},
watch: {},
methods: {
    adduserhanobj(){
        if (this.ruleForm.email === '') {
            return this.$message.error('错了哦，请填写邮箱');
        }
        if (this.ruleForm.username === '') {
            return this.$message.error('错了哦，用户名不能为空');
        }
        if(this.ruleForm.username.length<5){
            return this.$message.error('错了哦， 用户名最少5位');
        }  
        if (this.ruleForm.pass === '') {
            return this.$message.error('错了哦， 密码不能为空');
        }
        if(this.ruleForm.pass.length<5){
            return this.$message.error('错了哦， 密码最少6位');
        }  
        if (this.ruleForm.phone === '') {
             return this.$message.error('错了哦，手机号不能为空');
        }
        if(this.ruleForm.phone.length===11){
            return this.$message.error('错了哦， 请输入正确手机号');
        }  
        if(!Number.isInteger(this.ruleForm.phone)){
            return this.$message.error('错了哦， 请输入正确手机号');
        }  
        adduserHanobjfu({...this.ruleForm}).then(res=>{
            if(res.data==='用户名已存在'){
                this.$message.error('错了哦，用户名已存在');
            }else{
                this.$parent.tableData=res.data.filter(item=>item.username!=='admin')
                this.$parent.dialogFormVisible = false
                this.ruleForm={
                        pass: '',
                        phone: '',
                        username:'',
                        email:'',
                    }
            }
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