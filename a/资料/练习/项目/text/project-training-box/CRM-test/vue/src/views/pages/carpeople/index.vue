<!--
 * @Author: 王宁 1066860173@qq.com
 * @Date: 2022-06-10 14:28:33
 * @LastEditors: 王宁 1065860173@qq.com
 * @LastEditTime: 2022-06-13 22:53:45
 * @FilePath: \二组项目\project-training-box\CRM-test\vue\src\views\pages\carztbox\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="carztbox">
    <!-- 第一行 -->
    <div class="test-frist">
      <el-col :span="6" class="cardd">
        <el-card shadow="hover">
          <div class="frist-p1">空闲</div>
          <div class="frist-p2">4</div>
        </el-card>
      </el-col>
      <el-col :span="6" class="cardd">
        <el-card shadow="hover">
          <div class="frist-p1">出车</div>
          <div class="frist-p2">1</div>
        </el-card>
      </el-col>
      <el-col :span="6" class="cardd">
        <el-card shadow="hover">
          <div class="frist-p1">请假</div>
          <div class="frist-p2">0</div>
        </el-card>
      </el-col>
      <el-col :span="6" class="cardd">
        <el-card shadow="hover">
          <div class="frist-p1">离职</div>
          <div class="frist-p2">0</div>
        </el-card>
      </el-col>
    </div>
    <!-- 第二行 -->
    <div class="test-second">
      <!-- 第一个 -->
      <el-card class="box-card" shadow="hover">
        <div slot="header" class="clearfix">
          <span>驾驶员状态分布</span>
        </div>
        <div class="text1 item">
          <div ref="chart" style="width: 410px; height: 250px"></div>
        </div>
      </el-card>
      <!-- 第六个 -->
      <el-card class="box-card66" shadow="hover">
        <div slot="header" class="clearfix">
          <span>驾驶员状态</span>
        </div>
        <div class="text item">
          <template>
            <el-table
              :data="tableData"
              height="350"
              border
              style="width: 100%"
              :highlight-current-row="true"
            >
              <el-table-column
                prop="name"
                label="驾驶员姓名"
                width="180"
                sortable
              ></el-table-column>
              <el-table-column
                prop="state"
                label="驾驶员状态"
                width="180"
                sortable
              ></el-table-column>
              <el-table-column prop="" label=""></el-table-column>
            </el-table>
          </template>
        </div>
      </el-card>
    </div>
    <!-- 第三行 -->
    <div class="test-third">
      <!-- 第三个 -->
      <el-col :span="8">
        <el-card shadow="hover" id="box-card3">
          驾驶员姓名：
          <el-select v-model="value" clearable placeholder="请选择">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-card>
      </el-col>
      <!-- 第四个 -->
      <el-col :span="8">
        <el-card shadow="hover" id="box-card4">
          驾驶员电话：
          <el-select v-model="value1" clearable placeholder="请选择">
            <el-option
              v-for="item in options1"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-card>
      </el-col>
      <!-- 第五个 -->
      <el-col :span="8">
        <el-card shadow="hover" class="box-card5">筛选</el-card>
      </el-col>
      <template>
        <el-table
          :data="tableData1"
          height="350"
          border
          style="width: 100%"
          :default-sort="{ prop: 'date', order: 'descending' }"
          class="tab1"
        >
          <el-table-column
            prop="name"
            label="驾驶员姓名"
            width="150"
            sortable
          ></el-table-column>
          <el-table-column
            prop="shenfz"
            label="身份证号码"
            width="150"
            sortable
          ></el-table-column>
          <el-table-column
            prop="chustime"
            label="出生日期"
            width="150"
            sortable
          ></el-table-column>
          <el-table-column
            prop="sex"
            label="性别"
            width="150"
            sortable
          ></el-table-column>
          <el-table-column
            prop="wenh"
            label="文化程度"
            width="150"
            sortable
          ></el-table-column>
          <el-table-column
            prop="iphone"
            label="联系电话"
            width="150"
            sortable
          ></el-table-column>
          <el-table-column
            prop="place"
            label="家庭地址"
            width="150"
            sortable
          ></el-table-column>
          <el-table-column
            prop="state"
            label="空闲"
            width="150"
            sortable
          ></el-table-column>
          <el-table-column
            prop="weizhang"
            label="违章次数"
            width="150"
            sortable
          ></el-table-column>
          <el-table-column
            prop="shigu"
            label="事故次数"
            width="150"
            sortable
          ></el-table-column>
          <el-table-column
            prop="jiashinum"
            label="驾驶证号码"
            width="180"
            sortable
          ></el-table-column>
          <el-table-column
            prop="carhyl"
            label="耗油量（升）"
            width="180"
            sortable
          ></el-table-column>
          <el-table-column
            prop="chexing"
            label="准驾车型"
            width="180"
            sortable
          ></el-table-column>
          <el-table-column
            prop="lingzhengtime"
            label="初次领证日期"
            width="180"
            sortable
          ></el-table-column>
          <el-table-column
            prop="youxiaotime"
            label="有效期限"
            width="150"
            sortable
          ></el-table-column>
        </el-table>
      </template>
    </div>
    <!-- 分页 -->
    <FENYE class="fenye"></FENYE>
  </div>
</template>

<script>
import FENYE from '../../../components/Paging';
export default {
  // import引入的组件需要注入到对象中才能使用
  components: {
    FENYE,
  },
  data() {
    // 这里存放数据
    return {
      options: [
        {
          iphone: '',
        },
      ],
      options1: [
        {
          value: '',
          label: '',
        },
      ],
      value: '',
      value1: '',
      tableData: [],
      tableData1: [],
    };
  },
  computed: {},
  watch: {},
  methods: {
    getEchartData() {
      const chart = this.$refs.chart;
      if (chart) {
        const myChart = this.$echarts.init(chart);
        const option = {
          title: {
            text: '驾驶员状态表',
            left: 'center',
          },
          tooltip: {
            trigger: 'item',
          },
          legend: {
            orient: 'vertical',
            left: 'left',
          },
          series: [
            {
              name: 'Access From',
              type: 'pie',
              radius: '50%',
              data: [
                { value: 1, name: '出车' },
                { value: 7, name: '空闲' },
                { value: 1, name: '请假' },
                { value: 1, name: '离职' },
              ],
              emphasis: {
                itemStyle: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: 'rgba(0, 0, 0, 0.5)',
                },
              },
            },
          ],
        };
        myChart.setOption(option);
        window.addEventListener('resize', function () {
          myChart.resize();
        });
      }
      this.$on('hook:destroyed', () => {
        window.removeEventListener('resize', function () {
          // eslint-disable-next-line no-undef
          myChart.resize();
        });
      });
    },

    formatter(row, column) {
      return row.address;
    },
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.getEchartData();
  },
  beforeCreate() {}, // 生命周期 - 创建之前
  beforeMount() {}, // 生命周期 - 挂载之前
  beforeUpdate() {}, // 生命周期 - 更新之前
  updated() {}, // 生命周期 - 更新之后
  beforeDestroy() {}, // 生命周期 - 销毁之前
  destroyed() {}, // 生命周期 - 销毁完成
  activated() {}, // 如果页面有keep-alive缓存功能，这个函数会触发
};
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
.el-card__body {
  display: flex;
}
#box-card3 {
  width: 410px;
  height: 80px !important;
  position: absolute;
  left: 0px;
  top: 0px;
}
#box-card4 {
  width: 410px;
  height: 80px !important;
  position: absolute;
  left: 422px;
  top: 0px;
}
.box-card5 {
  width: 125px;
  height: 80px !important;
  position: absolute;
  left: 850px;
  top: 0px;
  text-align: center;
  line-height: 40px;
  background: gray;
  color: aliceblue;
}
.box-card66 {
  width: 1260px;
  height: 482px;
  position: absolute;
  left: 420px;
  top: 0px;
}
/* 第三行 */
.test-third {
  position: relative;
  width: 100%;
  margin-left: 4px;
  margin-top: 10px;
  height: 400px;
}
.tab1 {
  position: absolute;
  left: 0px;
  top: 85px;
}
</style>
