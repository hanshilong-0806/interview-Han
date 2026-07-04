<template>
<el-upload
  class="avatar-uploader"
  action="http://localhost:4001/api/v1/han/setUploadnianjian"
  :headers="headers"
  :on-success="handleAvatarSuccess"
  :show-file-list="false"
   :multiple='true'
  :before-upload="beforeAvatarUpload">
  <img v-if="imageUrl" :src="imageUrl" class="avatar">
  <i v-else class="el-icon-plus avatar-uploader-icon"></i>
</el-upload>
</template>

<script>
// import {getUserDataHan} from '../../../api/han-api'
import { getAccessToken } from '@/utils/storage';
export default {
//import引入的组件需要注入到对象中才能使用
components: {},
data() {
//这里存放数据
return {
        imageUrl: '',
        headers:{
            Authorization : getAccessToken()
        }
};
           
},
computed: {},
watch: {},
methods: {
      handleAvatarSuccess(res, file) {
        console.log(res);
        this.$parent.contentText=res.data.url
        this.$parent.srcList.push(res.data.url)
        console.log(this.$parent.srcList);
      //      getUserDataHan({
      //           username:this.$store.state.user.name
      //       }).then(res=>{
      //           console.log(res);
      //           this.$parent.circleUrl=res.data.avatar
      //       })
      //   this.imageUrl = URL.createObjectURL(file.raw);
      },
      beforeAvatarUpload(file) {
        const isJPG = file.type === 'image/jpeg';
        const isLt2M = file.size / 1024 / 1024 < 2;

        if (!isJPG) {
          this.$message.error('上传头像图片只能是 JPG 格式!');
        }
        if (!isLt2M) {
          this.$message.error('上传头像图片大小不能超过 2MB!');
        }
        return isJPG && isLt2M;
      }
},
//生命周期 - 创建完成（可以访问当前this实例）
created() {
console.log(this.$parent.userid);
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
<style >
/*@import url(); 引入公共css类*/
      .avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  .avatar-uploader .el-upload:hover {
    border-color: #409EFF;
  }
  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    line-height: 178px;
    text-align: center;
  }
  .avatar {
    width: 178px;
    height: 178px;
    display: block;
  }
</style>