<!--
 * @Author: 王宁 1065860173@qq.com
 * @Date: 2022-06-09 15:11:00
 * @LastEditors: 王宁 1065860173@qq.com
 * @LastEditTime: 2022-06-13 23:26:11
 * @FilePath: \二组项目\project-training-box\CRM-test\vue\src\views\pages\tongji\cheliang\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class='box'>
    <el-col :span="8">
      <el-card shadow="hover" id="box-card3">
        车牌号码：
        <el-select v-model="value" placeholder="请选择">
          <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
          </el-option>
        </el-select>
      </el-card>
    </el-col>
    <el-col :span="8">
      <el-card shadow="hover" class="box-card5">
        筛选
      </el-card>
    </el-col>
    <el-card class="box-card" shadow="hover">
      <div slot="header" class="clearfix">
        <span>驾驶员状态分布</span>
      </div>
      <div class="text1 item">
        <div ref="chart" style="width: 100%; height: 400px"></div>
      </div>
    </el-card>
    <el-card class="box-card66" shadow="hover">
      <div slot="header" class="clearfix">
        <span>车辆状态</span>
      </div>
      <div class="text item">
        <template>
          <el-table :data="tableData" height="280" border style="width: 100%" :highlight-current-row="true">
            <el-table-column prop="date" label="出车事件" width="120" sortable>
            </el-table-column>
            <el-table-column prop="car" label="车牌号码" width="120" sortable>
            </el-table-column>
            <el-table-column prop="num" label="出车次数" width="120" sortable>
            </el-table-column>
            <el-table-column prop="xingslc" label="行驶里程" width="120" sortable>
            </el-table-column>
            <el-table-column prop="" label="">
            </el-table-column>
          </el-table>
        </template>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  //import引入的组件需要注入到对象中才能使用
  components: {},
  data() {
    //这里存放数据
    return {
      tableData: [],
      options: [],
      value: ''
    };
  },
  computed: {},
  watch: {},
  methods: {
    getEchartData() {
      const chart = this.$refs.chart
      const setEchartWH = { //设置控制图表大小变量
        width: 615,
        height: 300
      };
      if (chart) {
        const myChart = this.$echarts.init(chart, setEchartWH)
        const option = {
          xAxis: {
            type: 'category',
            data: ['苏B·586V9', '苏B·XD155', '苏B·XR088']
          },
          yAxis: {
            type: 'value'
          },
          series: [
            {
              data: [80, 550, 400],
              type: 'line',
            }
          ]
        }
        myChart.setOption(option)
        window.addEventListener("resize", function () {
          myChart.resize()
        })
      }
      this.$on('hook:destroyed', () => {
        window.removeEventListener("resize", function () {
          myChart.resize();
        });
      })
    },

  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.getEchartData()

  },
  beforeCreate() { }, //生命周期 - 创建之前
  beforeMount() { }, //生命周期 - 挂载之前
  beforeUpdate() { }, //生命周期 - 更新之前
  updated() { }, //生命周期 - 更新之后
  beforeDestroy() { }, //生命周期 - 销毁之前
  destroyed() { }, //生命周期 - 销毁完成
  activated() { }, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style scoped>
/*@import url(); 引入公共css类*/
.box {
  width: 100%;
  height: 650px;
  padding: 10px;
  background: rgb(244, 246, 249);
  position: relative;
}
#box-card3 {
  width: 350px;
  height: 80px;
  position: absolute;
}
.box-card5 {
  width: 125px;
  height: 80px;
  position: absolute;
  left: 380px;
  top: 10px;
  text-align: center;
  line-height: 40px;
  background: gray;
  color: aliceblue;
}
.box-card66 {
  width: 800px;
  height: 500px;
  position: absolute;
  top: 100px;
  left: 10px;
}
.box-card {
  width: 857px;
  height: 588px;
  position: absolute;
  left: 820px;
}
</style>