<template>
  <el-dialog
    title="找回密码"
    :visible.sync="$parent.dialogVisible"
    width="32%"
    center
    :before-close="handleClose"
  >
    <el-form
      :model="ruleForm"
      status-icon
      :rules="rules"
      ref="ruleForm"
      label-width="100px"
      class="demo-ruleForm"
    >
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
        <el-input
          class="myinput"
          type="password"
          placeholder="请输入密码"
          v-model="ruleForm.pass"
          autocomplete="off"
        ></el-input>
      </el-form-item>
      <el-form-item label="确认密码：" prop="checkPass">
        <el-input
          class="myinput"
          type="password"
          placeholder="请再次输入密码"
          v-model="ruleForm.checkPass"
          autocomplete="off"
        ></el-input>
      </el-form-item>
      <el-form-item label="手机号：" prop="phone">
        <el-input
          class="myinput"
          placeholder="请输入手机号"
          v-model.number="ruleForm.phone"
        ></el-input>
      </el-form-item>

      <el-form-item label="验证码：" prop="yanzhengma">
        <el-input
          class="myinput myinputhan"
          ref="yanzhengma"
          v-model="ruleForm.yanzhengma"
          placeholder="请输入手机验证码"
          name="yanzhengma"
          type="text"
          tabindex="1"
          autocomplete="on"
        />
        <el-button :disabled="isShow" class="sendhancode" @click="sendCode">
          {{ send }}
        </el-button>
      </el-form-item>
    </el-form>

    <span slot="footer" class="dialog-footer">
      <el-button class="hanbutton" @click="setalert">取 消</el-button>
      <el-button type="primary" @click="oksetpass">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
import { setuserpasshan, getHanSendCode } from '../../../api/han-api';
export default {
  // import引入的组件需要注入到对象中才能使用
  components: {},
  data() {
    const yanzhengma = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('验证码不能为空'));
      } else {
        callback();
      }
    };
    const username = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('用户名不能为空'));
      } else {
        callback();
      }
    };
    const checkPhone = (rule, value, callback) => {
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
    const validatePass = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入密码'));
      } else if (value.length < 6) {
        callback(new Error('密码最少6位'));
      } else {
        if (this.ruleForm.checkPass !== '') {
          this.$refs.ruleForm.validateField('checkPass');
        }
        callback();
      }
    };
    const validatePass2 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请再次输入密码'));
      } else if (value.length < 6) {
        callback(new Error('密码最少6位'));
      } else if (value !== this.ruleForm.pass) {
        callback(new Error('两次输入密码不一致!'));
      } else {
        callback();
      }
    };
    return {
      send: '点击发送验证码',
      isShow: false,
      hancode: '',
      ruleForm: {
        pass: '',
        checkPass: '',
        phone: '',
        username: '',
        yanzhengma: '',
      },
      rules: {
        yanzhengma: [{ validator: yanzhengma, trigger: 'blur' }],
        username: [{ validator: username, trigger: 'blur' }],
        pass: [{ validator: validatePass, trigger: 'blur' }],
        checkPass: [{ validator: validatePass2, trigger: 'blur' }],
        phone: [{ validator: checkPhone, trigger: 'blur' }],
      },
    };
  },
  computed: {},
  watch: {},
  methods: {
    // 修改密码
    oksetpass() {
      if (this.ruleForm.yanzhengma !== this.hancode) {
        return this.$message.error('错了哦，验证码错误');
      }
      setuserpasshan({
        username: this.ruleForm.username,
        password: this.ruleForm.pass,
      });
      this.$message({
        message: '密码修改成功',
        type: 'success',
      });
      this.$parent.dialogVisible = false;
    },

    setalert() {
      this.$parent.dialogVisible = false;
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then((_) => {
          done();
        })
        .catch((_) => {});
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          alert('submit!');
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    // 获取验证码
    sendCode() {
      const str = '123456789';
      for (let i = 0; i < 6; i++) {
        const num = Math.floor(Math.random() * str.length);
        this.hancode += str[num];
      }
      console.log(this.hancode);
      console.log('发送验证码');

      if (this.ruleForm.phone.length < 10) {
        return this.$message.error('错了哦，请输入正确手机号');
      }

      getHanSendCode({
        code: this.hancode,
        phone: this.ruleForm.phone,
      });

      this.isShow = true;
      let num = 60;
      const timer = setInterval(() => {
        num--;
        this.send = num + '秒后可重发验证码';
        if (num <= 0) {
          clearInterval(timer);
          this.isShow = false;
          this.send = '点击发送验证码';
        }
      }, 1000);
    },
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  beforeCreate() {}, // 生命周期 - 创建之前
  beforeMount() {}, // 生命周期 - 挂载之前
  beforeUpdate() {}, // 生命周期 - 更新之前
  updated() {}, // 生命周期 - 更新之后
  beforeDestroy() {}, // 生命周期 - 销毁之前
  destroyed() {}, // 生命周期 - 销毁完成
  activated() {}, // 如果页面有keep-alive缓存功能，这个函数会触发
};
</script>
<style>
/*@import url(); 引入公共css类*/
.el-dialog__body {
  padding-bottom: 0 !important;
}
.sendhancode {
  font-size: 10px;
  padding: 12px 8px;
}

.el-dialog__header {
  background-color: #409eff;
}
.el-dialog__title {
  color: #fff;
  font-size: 20px;
}
.myinputhan {
  width: 55% !important;
  margin-right: 20px;
}
.myinputhan input {
  width: 150px;
}
.myinput {
  border: 1px solid #ccc !important;
}
.hanbutton {
  margin-left: 50%;
}
</style>
