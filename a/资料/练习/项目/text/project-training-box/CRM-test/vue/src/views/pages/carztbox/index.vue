<!--
 * @Author: 王宁 1066860173@qq.com
 * @Date: 2022-06-10 14:28:33
 * @LastEditors: 王宁 1065860173@qq.com
 * @LastEditTime: 2022-06-13 22:53:23
 * @FilePath: \二组项目\project-training-box\CRM-test\vue\src\views\pages\carztbox\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="carztbox">
    <!-- 第一行 -->
    <div class="test-frist">
      <el-col :span="6" class="cardd">
        <el-card shadow="hover">
          <div class="frist-p1">出车</div>
          <div class="frist-p2">1</div>
        </el-card>
      </el-col>
      <el-col :span="6" class="cardd">
        <el-card shadow="hover">
          <div class="frist-p1">维修</div>
          <div class="frist-p2">1</div>
        </el-card>
      </el-col>
      <el-col :span="6" class="cardd">
        <el-card shadow="hover">
          <div class="frist-p1">可用</div>
          <div class="frist-p2">1</div>
        </el-card>
      </el-col>
      <el-col :span="6" class="cardd">
        <el-card shadow="hover">
          <div class="frist-p1">其他</div>
          <div class="frist-p2">1</div>
        </el-card>
      </el-col>
    </div>
    <!-- 第二行 -->
    <div class="test-second">
      <!-- 第一个 -->
      <el-card class="box-card" shadow="hover">
        <div slot="header" class="clearfix">
          <span>车辆统计</span>
        </div>
        <div class="text1 item">
          <div ref="chart" style="width: 410px;height:250px;"></div>
        </div>
      </el-card>
      <!-- 第二个 -->
      <el-card class="box-card2" shadow="hover">
        <div slot="header" class="clearfix">
          <span>车辆类型</span>
        </div>
        <div class="text1 item">
          <div ref="chart2" style="width: 410px;height:250px;"></div>
        </div>
      </el-card>
      <!-- 第三个 -->
      <el-col :span="8">
        <el-card shadow="hover" id="box-card3">
          车牌号码：
          <el-select v-model="value" clearable placeholder="请选择">
            <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-card>
      </el-col>
      <!-- 第四个 -->
      <el-col :span="8">
        <el-card shadow="hover" id="box-card4">
          当前状态：
          <el-select v-model="value1" clearable placeholder="请选择">
            <el-option v-for="item in options1" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-card>
      </el-col>
      <!-- 第五个 -->
      <el-col :span="8">
        <el-card shadow="hover" class="box-card5">
          筛选
        </el-card>
      </el-col>
      <!-- 第六个 -->
      <el-card class="box-card66" shadow="hover">
        <div slot="header" class="clearfix">
          <span>车辆状态</span>
        </div>
        <div class="text item">
          <template>
            <el-table :data="tableData" height="280" border style="width: 100%" :highlight-current-row="true">
              <el-table-column prop="date" label="日期" width="180" sortable>
              </el-table-column>
              <el-table-column prop="car" label="车牌号" width="180" sortable>
              </el-table-column>
              <el-table-column prop="state" label="当前状态" sortable>
              </el-table-column>
            </el-table>
          </template>
        </div>
      </el-card>
    </div>
    <!-- 第三行 -->
    <div class="test-third">
      <template>
        <el-table :data="tableData1" height="350" border style="width: 100%" :default-sort="{prop: 'date', order: 'descending'}" class="tab1">
          <el-table-column prop="car" label="车牌号码" width="150" sortable>
          </el-table-column>
          <el-table-column prop="carcard" label="车牌品牌" width="150" sortable>
          </el-table-column>
          <el-table-column prop="carxh" label="车辆型号" width="150" sortable>
          </el-table-column>
          <el-table-column prop="carlx" label="车辆类型" width="150" sortable>
          </el-table-column>
          <el-table-column prop="carpeople" label="驾驶员" width="150" sortable>
          </el-table-column>
          <el-table-column prop="carbm" label="所属部门" width="150" sortable>
          </el-table-column>
          <el-table-column prop="carcd" label="所属车队" width="150" sortable>
          </el-table-column>
          <el-table-column prop="cartime" label="购置日期" width="150" sortable>
          </el-table-column>
          <el-table-column prop="carprice" label="购买价格" width="150" sortable>
          </el-table-column>
          <el-table-column prop="carcctime" label="出厂日期" width="150" sortable>
          </el-table-column>
          <el-table-column prop="carzw" label="座位数（座）" width="180" sortable>
          </el-table-column>
          <el-table-column prop="carhyl" label="耗油量（升）" width="180" sortable>
          </el-table-column>
          <el-table-column prop="carlc" label="初始里程（公里）" width="180" sortable>
          </el-table-column>
          <el-table-column prop="cardclc" label="当前里程（公里）" width="180" sortable>
          </el-table-column>
          <el-table-column prop="carstate" label="当前状态" width="150" sortable>
          </el-table-column>
          <el-table-column prop="carbaoyang" label="上次保养时间" width="150" sortable>
          </el-table-column>
          <el-table-column prop="carbaof" label="是否报废" width="150" sortable>
          </el-table-column>
        </el-table>
      </template>
    </div>
    <!-- 分页 -->
    <FENYE class="fenye"></FENYE>
  </div>
</template>

<script>
import FENYE from '../../../components/Paging'

export default {
  //import引入的组件需要注入到对象中才能使用
  components: { FENYE },
  data() {
    //这里存放数据
    return {
      options: [{
        value: '选项1',
        label: '苏B.586V9'
      }, {
        value: '选项2',
        label: '苏B.XD155'
      }, {
        value: '选项3',
        label: '苏B.XD550'
      }, {
        value: '选项4',
        label: '苏B.XD905'
      }, {
        value: '选项5',
        label: '苏B.XR088'
      }],
      options1: [{
        value: '选项1',
        label: '出车'
      }, {
        value: '选项2',
        label: '可用'
      }, {
        value: '选项3',
        label: '维修'
      }],
      value: '',
      value1: '',
      tableData: [{
        date: '2022-06-13',
        car: '苏B·XD155',
        state: '可用'
      },
      {
        date: '2022-06-13',
        car: '苏B·586V9',
        state: '可用'
      },
      {
        date: '2022-06-13',
        car: '苏B·XD550',
        state: '可用'
      },
      {
        date: '2022-06-13',
        car: '苏B·XD905',
        state: '出车'
      },
      {
        date: '2022-06-13',
        car: '苏B·XR088',
        state: '维修'
      }],
      tableData1: [1]

    };
  },
  computed: {},
  watch: {},
  methods: {
    getEchartData() {
      const chart = this.$refs.chart
      if (chart) {
        const myChart = this.$echarts.init(chart)
        const option = {
          title: {
            text: '车辆'
          },
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {},
          grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
          },
          xAxis: {
            type: 'value',
            boundaryGap: [0, 0.01]
          },
          yAxis: {
            type: 'category',
            data: ['1车队', '2车队', '3车队', '4车队', '5车队']
          },
          series: [
            {
              name: '车辆',
              type: 'bar',
              data: [2, 1, 1, 1, 1]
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
    getEchartData2() {
      const chart2 = this.$refs.chart2
      if (chart2) {
        const myChart = this.$echarts.init(chart2)
        const option = {
          title: {
            text: '车辆类型',
            subtext: '数量',
            left: 'center'
          },
          tooltip: {
            trigger: 'item'
          },
          legend: {
            orient: 'vertical',
            left: 'left'
          },
          series: [
            {
              name: '数量',
              type: 'pie',
              radius: '50%',
              data: [
                { value: 1, name: '货车' },
                { value: 2, name: '商务车' },
                { value: 3, name: '客车' },
                { value: 4, name: '轿车' },
              ],
              emphasis: {
                itemStyle: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
              }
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
    formatter(row, column) {
      return row.address;
    }

  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.getEchartData()
    this.getEchartData2()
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
.carztbox {
  width: 100%;
  height: 100%;
  padding: 10px;
  background: rgb(244, 246, 249);
}
/* 第一行 */
.test-frist {
  width: 100%;
  height: 140px;
  display: flex;
  justify-content: space-around;
}
.cardd {
  height: 135px;
  margin: 0px 5px;
}
.el-card {
  height: 135px;
  position: relative;
}
.frist-p1 {
  font-size: 14px;
  position: absolute;
  top: 10px;
  left: 15px;
  font-weight: bold;
}
.frist-p2 {
  text-align: center;
  margin-top: 40px;
  font-size: 25px;
}
/* 第二行 */
.test-second {
  margin-left: 4px;
  height: 482px;
  position: relative;
}
.text {
  font-size: 14px;
}
.text1 {
  margin-top: 65px;
}
.item {
  margin-bottom: 18px;
}

.clearfix:before,
.clearfix:after {
  display: table;
  content: '';
}
.clearfix:after {
  clear: both;
}

.box-card {
  width: 412px;
  height: 100%;
}
.box-card2 {
  width: 410px;
  height: 100%;
  position: absolute;
  left: 422px;
  top: 0px;
}
#box-card3 {
  width: 350px;
  height: 80px !important;
  position: absolute;
  left: 844px;
  top: 0px;
}
#box-card4 {
  width: 350px;
  height: 80px !important;
  position: absolute;
  left: 1200px;
  top: 0px;
}
.box-card5 {
  width: 125px;
  height: 80px !important;
  position: absolute;
  left: 1555px;
  top: 0px;
  text-align: center;
  line-height: 40px;
  background: gray;
  color: aliceblue;
}
.box-card66 {
  width: 840px;
  height: 396px;
  position: absolute;
  left: 844px;
  top: 85px;
}
/* 第三行 */
.test-third {
  width: 100%;
  margin-left: 4px;
  margin-top: 10px;
  height: 320px;
}
</style>