<template>
<div class='box'>
    <div class="shang">
        <h1>车辆保险登记</h1>
        <el-button @click="dengjihan" type="primary">登记</el-button>
    </div>
  <div class="bottom">
    <el-descriptions class="margin-top"  direction="vertical"  title="" :column="3" :size="size"  border>
    <el-descriptions-item >
      <template slot="label">
        <i class="el-icon-c-scale-to-original"></i>
        车牌号码 ：
      </template>
      <el-input class="mycenterInputHan"  v-model="carNum"></el-input>
    </el-descriptions-item>
    <el-descriptions-item >
      <template slot="label">
        <i class="el-icon-time"></i>
        参保日期 ：
      </template>
      <el-input class="mycenterInputHan" type="date"  v-model="canbaotime"></el-input>
    </el-descriptions-item>
    <el-descriptions-item >
      <template slot="label">
        <i class="el-icon-s-home"></i>
        车辆所属部门 ：
      </template>
      <el-input class="mycenterInputHan"  v-model="bumen"></el-input>
    </el-descriptions-item>
    <el-descriptions-item >
      <template slot="label">
        <i class="el-icon-s-order"></i>
        保单号 ：
      </template>
      <el-input class="mycenterInputHan"  v-model="baodanhao"></el-input>
    </el-descriptions-item>
    <el-descriptions-item >
      <template slot="label">
        <i class="el-icon-office-building"></i>
        保险公司 ：
      </template>
      <el-input class="mycenterInputHan"  v-model="baoxiangongsi"></el-input>
    </el-descriptions-item>
    <el-descriptions-item >
            <template slot="label">
              <i class="el-icon-tickets"></i>
              参保明细 -
            </template>
            <template slot="label">
              交强险 ：
            </template>
            <el-input class="mycenterInputHan"  v-model="jiaoqiangxian"></el-input>
    </el-descriptions-item>
    <el-descriptions-item >
            <template slot="label">
              <i class="el-icon-tickets"></i>
              参保明细 -
            </template>
            <template slot="label">
              机动车辆损失险 ：
            </template>
            <el-input class="mycenterInputHan"  v-model="sunshixian"></el-input>
    </el-descriptions-item>
    <el-descriptions-item >
            <template slot="label">
                <i class="el-icon-tickets"></i>
              参保明细 -
            </template>
            <template slot="label">
              玻璃单独破碎险 ：
            </template>
            <el-input class="mycenterInputHan"   v-model="bolixian"></el-input>
    </el-descriptions-item>
    <el-descriptions-item >
      <template slot="label">
        <i class="el-icon-coin"></i>
        保险金额 ：
      </template>
      <el-input class="mycenterInputHan"  v-model="getfeiyong"></el-input>
    </el-descriptions-item>
    <el-descriptions-item >
      <template slot="label">
        <i class="el-icon-user-solid"></i>
        经手人 ：
      </template>
      <el-input class="mycenterInputHan"   v-model="jingshouren"></el-input>
    </el-descriptions-item>
    <el-descriptions-item >
      <template slot="label">
        <i class="el-icon-time"></i>
        到期日期 ：
      </template>
      <el-input class="mycenterInputHan" type="date"   v-model="daoqiTime"></el-input>
    </el-descriptions-item>
    <el-descriptions-item >
      <template slot="label">
        <i class="el-icon-circle-plus"></i>
        备注(年检发票) ：
      </template>
       <div class="dingweidivhan">
         <span class="tupainhan">添加图片</span>
          <el-image 
            style="width: 100px; height: 100px"
            :src="contentText" 
            :preview-src-list="srcList">
                
        </el-image>
       </div>
    </el-descriptions-item>
  </el-descriptions>
  </div>
    <div class="dingwei">
    <UploadHan></UploadHan>
    </div>
</div>
</template>

<script>
import {addBaoXianHan} from '../../../../api/han-api'
import UploadHan from '../../nianjianguanli/nianjiandengji/uploadhan.vue'
export default {
//import引入的组件需要注入到对象中才能使用
components: {UploadHan},
  data() {
      return {
        size:"",
          carNum: '',
          canbaotime:'',
          bumen:'',
          baodanhao:'',
          baoxiangongsi:'',
          jiaoqiangxian:'',
          sunshixian:'',
          bolixian:'',
          daoqiTime:'',
          jingshouren:'',
          contentText:'https://cube.elemecdn.com/e/fd/0fc7d20532fdaf769a25683617711png.png',
          srcList: [ ],
      }
},
computed: {
    getfeiyong(){
        return +this.jiaoqiangxian+ +this.sunshixian+ +this.bolixian
    }
},
watch: {},            
methods: {
    dengjihan(){
        console.log(this.$store.state.user.name);
        addBaoXianHan({
            carNum: this.carNum,
            canbaotime: this.canbaotime,
            bumen: this.bumen,
            baodanhao: this.baodanhao,
            baoxiangongsi: this.baoxiangongsi,
            jiaoqiangxian: this.jiaoqiangxian,
            sunshixian: this.sunshixian,
            bolixian: this.bolixian,
            daoqiTime: this.daoqiTime,
            jingshouren: this.jingshouren,
            srcList:this.srcList,
            getfeiyong: this.getfeiyong, 
             username:this.$store.state.user.name
        })
        this.$message({
          message: '登记成功',
          type: 'success'
        });
        this.carNum='',
        this.canbaotime='',
        this.bumen='',
        this.baodanhao='',
        this.baoxiangongsi='',
        this.jiaoqiangxian='',
        this.sunshixian='',
        this.bolixian='',
        this.daoqiTime='',
        this.jingshouren='',
        this.contentText='https://cube.elemecdn.com/e/fd/0fc7d20532fdaf769a25683617711png.png',
        this.srcList=[ ]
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
.box{
    position: relative;
}
.bottom{

    padding: 0px 20px;
}
    .shang{
        width: 100%;
        height: 40px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 20px 0px ;
        padding: 0px 10px;
    }
    .dingwei{
        width: 107px;
        height: 100px;
        overflow: hidden;
        position: absolute;
        bottom: 3%;
        opacity: 0;
        left: 66%;
    }
    .tupainhan{
        display: inline-block;
        margin-right: 20px;
        width: 107px;
        height: 100px;
        border: 1px solid #ccc;
        line-height: 100px;
        text-align: center;
    }
    .dingweidivhan{
        display: flex;
        justify-content: flex-start;
        align-items: center;
    }
</style>