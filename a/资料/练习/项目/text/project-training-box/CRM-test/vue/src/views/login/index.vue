<template>
  <div class="login-container">
    <div class="beijingclass">
      <img src="../../../public/imgs/beijing.jpeg" alt="" />
    </div>
    <el-form
      ref="loginForm"
      :model="loginForm"
      :rules="loginRules"
      class="login-form"
      autocomplete="on"
      label-position="left"
    >
      <div class="title-container">
        <h3 class="title">振涛国际集團管理系统系统</h3>
      </div>

      <el-form-item prop="username">
        <span class="svg-container">
          <!--icon图标-->
          <svg-icon icon-class="user" class-name="aa" />
        </span>
        <el-input
          ref="username"
          v-model="loginForm.username"
          placeholder="请输入用户名"
          name="username"
          type="text"
          tabindex="1"
          autocomplete="on"
        />
      </el-form-item>

      <el-tooltip
        v-model="capsTooltip"
        content="Caps lock is On"
        placement="right"
        manual
      >
        <el-form-item prop="password">
          <span class="svg-container">
            <svg-icon icon-class="password" />
          </span>
          <el-input
            :key="passwordType"
            ref="password"
            v-model="loginForm.password"
            :type="passwordType"
            placeholder="请输入密码"
            name="password"
            tabindex="2"
            autocomplete="on"
            @keyup.native="checkCapslock"
            @blur="capsTooltip = false"
            @keyup.enter.native="handleLogin"
          />
          <span class="show-pwd" @click="showPwd">
            <svg-icon
              :icon-class="passwordType === 'password' ? 'eye' : 'eye-open'"
            />
          </span>
        </el-form-item>
      </el-tooltip>

      <el-form-item class="yanzheng" prop="username">
        <span class="svg-container">
          <!--icon图标-->
          <svg-icon icon-class="user" class-name="aa" />
        </span>
        <el-input
          ref="yanzhengma"
          v-model="yanzhengma"
          placeholder="请输入验证码"
          name="yanzhengma"
          type="text"
          tabindex="1"
          autocomplete="on"
        />
        <div class="code">
          <s-identify :identifyCode="identifyCode"></s-identify>
          <span @click="refreshCode">看不清？换一张</span>
        </div>
      </el-form-item>

      <el-button
        :loading="loading"
        type="primary"
        style="width: 100%; margin-bottom: 30"
        @click.native.prevent="handleLogin"
      >
        登录
      </el-button>
      <div @click="setalert" class="wangji">忘记密码？</div>
    </el-form>
    <AlertLogin></AlertLogin>
  </div>
</template>

<script>
import { validUsername } from '@/utils/validate';
import SIdentify from './auth-code';
import AlertLogin from './alert-login';
export default {
  name: 'Login',
  components: { SIdentify, AlertLogin },
  data() {
    const validateUsername = (rule, value, callback) => {
      if (!validUsername(value)) {
        callback(new Error('请输入正确的用户名'));
      } else {
        callback();
      }
    };
    const validatePassword = (rule, value, callback) => {
      if (value.length < 6) {
        callback(new Error('密码不能小于6位'));
      } else {
        callback();
      }
    };
    return {
      loginForm: {
        username: '',
        password: '',
      },
      dialogVisible: false, // 弹框开关
      identifyCode: '', // 随机验证码
      yanzhengma: '', // 验证码
      loginRules: {
        username: [
          { required: true, trigger: 'blur', validator: validateUsername },
        ],
        password: [
          { required: true, trigger: 'blur', validator: validatePassword },
        ],
      },
      passwordType: 'password',
      capsTooltip: false,
      loading: false,
      showDialog: false,
      redirect: undefined,
      otherQuery: {},
    };
  },
  watch: {
    $route: {
      handler: function (route) {
        const query = route.query;
        if (query) {
          this.redirect = query.redirect;
          this.otherQuery = this.getOtherQuery(query);
        }
      },
      immediate: true,
    },
  },
  created() {
    // window.addEventListener('storage', this.afterQRScan)
    this.refreshCode();
  },
  mounted() {
    if (this.loginForm.username === '') {
      this.$refs.username.focus();
    } else if (this.loginForm.password === '') {
      this.$refs.password.focus();
    }
  },
  destroyed() {
    // window.removeEventListener('storage', this.afterQRScan)
  },
  methods: {
    // 弹框开关
    setalert() {
      this.dialogVisible = true;
    },
    checkCapslock(e) {
      const { key } = e;
      this.capsTooltip = key && key.length === 1 && key >= 'A' && key <= 'Z';
    },
    showPwd() {
      if (this.passwordType === 'password') {
        this.passwordType = '';
      } else {
        this.passwordType = 'password';
      }
      this.$nextTick(() => {
        this.$refs.password.focus();
      });
    },
    open() {
      this.$message.error('验证码错误');
    },
    // 点击登录按钮   stort中 user.js
    handleLogin() {
      if (this.yanzhengma !== this.identifyCode) {
        this.open();
        return;
      }
      this.$refs.loginForm.validate((valid) => {
        if (valid) {
          this.loading = true;
          this.$store
            .dispatch('user/login', this.loginForm)
            .then(() => {
              console.log(1111);
              // 不显示登录bug
              // location.href = '/';
              this.$router.push({
                path: this.redirect || '/',
                query: this.otherQuery,
              });
              this.loading = false;
            })
            .catch(() => {
              this.$message.error('错了哦，密码或用户名错误！');
              this.loading = false;
            });
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    getOtherQuery(query) {
      return Object.keys(query).reduce((acc, cur) => {
        if (cur !== 'redirect') {
          acc[cur] = query[cur];
        }
        return acc;
      }, {});
    },
    // 生成随机数
    randomNum() {
      const str = 'abcdefthijklmnopqrstuvwxyz1234567890';
      const num = Math.floor(Math.random() * str.length);
      return str[num];
    },
    // 更新验证码
    refreshCode() {
      this.identifyCode = '';

      this.makeCode(4);

      console.log('当前验证码==', this.identifyCode);
    },
    // 随机生成验证码字符串
    makeCode(len) {
      let str = '';
      for (let i = 0; i < len; i++) {
        str += this.randomNum();
      }
      this.identifyCode = str;
    },
  },
};
</script>

<style lang="scss">
/* 修复input 背景不协调 和光标变色 */
/* Detail see https://github.com/PanJiaChen/vue-element-admin/pull/927 */

$bg: #283443;
$light_gray: #000;
$cursor: #000;

@supports (-webkit-mask: none) and (not (cater-color: $cursor)) {
  .login-container .el-input input {
    color: $cursor;
  }
}

/* reset element-ui css */
.login-container {
  .el-input {
    display: inline-block;
    height: 47px;
    width: 85%;

    input {
      background: transparent;
      border: 0;
      -webkit-appearance: none;
      border-radius: 0;
      padding: 12px 5px 12px 15px;
      color: $light_gray;
      height: 47px;
      caret-color: $cursor;

      &:-webkit-autofill {
        box-shadow: 0 0 0 1000 $bg inset !important;
        -webkit-text-fill-color: $cursor !important;
      }
    }
  }

  .el-form-item {
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: #fff;
    border-radius: 5px;
    color: #000;
  }
}
</style>

<style lang="scss" scoped>
$bg: #2d3a4b;
$dark_gray: #000;
$light_gray: #409eff;

.wangji {
  margin-top: 10px;
  padding: 0px 20px;
  text-align: right;
  color: rgb(153, 147, 147);
}
.wangji:hover {
  color: #000;
}
.code {
  display: flex;
  position: absolute;
  top: 6px;
  right: 0px;
}

.yanzheng {
  position: relative;
}

.beijingclass {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
}
.beijingclass img {
  width: 100%;
  height: 100%;
}
.login-container {
  min-height: 100%;
  width: 100%;
  // background-color: $bg;
  overflow: hidden;

  .login-form {
    background-color: rgba($color: #fff, $alpha: 0.7);
    position: relative;
    width: 520px;
    max-width: 100%;
    padding: 30px 35px 50px 35px;
    margin: 154px auto;
    overflow: hidden;
  }

  .tips {
    font-size: 14px;
    color: #fff;
    margin-bottom: 10px;

    span {
      &:first-of-type {
        margin-right: 16px;
      }
    }
  }

  .svg-container {
    padding: 6px 5px 6px 15px;
    color: $dark_gray;
    vertical-align: middle;
    width: 30px;
    display: inline-block;
  }

  .title-container {
    position: relative;

    .title {
      font-size: 26px;
      color: $light_gray;
      margin: 0 auto 40px auto;
      text-align: center;
      font-weight: bold;
    }
  }

  .show-pwd {
    position: absolute;
    right: 10px;
    top: 7px;
    font-size: 16px;
    color: $dark_gray;
    cursor: pointer;
    user-select: none;
  }

  .thirdparty-button {
    position: absolute;
    right: 0;
    bottom: 6px;
  }

  @media only screen and (max-width: 470px) {
    .thirdparty-button {
      display: none;
    }
  }
}
</style>
