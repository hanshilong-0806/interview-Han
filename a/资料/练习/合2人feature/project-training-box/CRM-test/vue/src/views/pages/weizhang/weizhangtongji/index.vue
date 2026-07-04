<!--
 * @Author: 陈苏闽 453690558@qq.com
 * @Date: 2022-06-09 10:12:07
 * @LastEditors: 陈苏闽 453690558@qq.com
 * @LastEditTime: 2022-06-15 18:33:33
 * @FilePath: \long\vue\src\views\pages\weizhang\weizhangtongji\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="body-content" style="left: 0px">
    <div class="fx-dashboard-entry-view">
      <div class="content-header">
        <div class="entry-name" title="车辆违章统计">车辆违章统计</div>
        <div class="header-btn-wrapper">
          <div class="header-btn">
            <button class="x-button size-normal style-text has-icon">
              <i class="x-icon iconfont-fx-pc icon-enlarge"></i>
              <span>全屏</span>
            </button>
          </div>
        </div>
      </div>

      <div class="dashboard-panel" tabindex="-1">
        <div class="fx-dash-layout">
          <!-- 违章日期 -->
          <div
            class="fx-dash-container dash-widget"
            data-source="_widget_1554861793950#5cad4b497bad643c816cd39b@629d6ed4868b39000859f3c1"
            style="top: 12px; left: 20px; width: 500px; height: 80px"
          >
            <div class="fx-dash-filter">
              <div class="filter-head">
                <div class="head-label">违章日期</div>
                <div class="head-method">
                  <div
                    class="x-combo dash-custom-method-undefined-_widget_1554861793950"
                    tabindex="0"
                  >
                    <div class="x-dropdown-trigger">
                      <div class="dropdown-custom-trigger">
                        <div class="method-combo-trigger">
                          <span>{{ selectState }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="filter-content">
                <el-date-picker
                  v-model="timeValue"
                  size="small"
                  style="width: 100%"
                  type="date"
                  placeholder="选择日期"
                ></el-date-picker>
              </div>
            </div>
          </div>
          <!-- 所属车队 -->
          <div
            class="fx-dash-container dash-widget"
            data-source="_widget_1554861793980#5cad4b497bad643c816cd39b@629d6ed4868b39000859f3c1"
            style="top: 12px; left: 530px; width: 412.5px; height: 80px"
          >
            <div class="fx-dash-filter">
              <div class="filter-head">
                <div class="head-label">所属车队</div>
                <div class="head-method">
                  <div
                    class="x-combo dash-custom-method-undefined-_widget_1554861793980"
                    tabindex="0"
                  >
                    <div class="x-dropdown-trigger">
                      <div class="dropdown-custom-trigger">
                        <div class="method-combo-trigger" @click="selectShow1">
                          <span>{{ selectState1 }}</span>
                          <i class="x-icon iconfont-fx-pc icon-arrow-down"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="filter-content">
                <el-select
                  clearable
                  size="small"
                  style="width: 100%"
                  v-model="inputValue"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in fleetData"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </div>
            </div>
          </div>
          <!-- 驾驶员 -->
          <div
            class="fx-dash-container dash-widget"
            data-source="_widget_1554861793998#5cad4b497bad643c816cd39b@629d6ed4868b39000859f3c1"
            style="top: 12px; left: 955px; width: 412.5px; height: 80px"
          >
            <div class="fx-dash-filter">
              <div class="filter-head">
                <div class="head-label">驾驶员</div>
                <div class="head-method">
                  <div
                    class="x-combo dash-custom-method-undefined-_widget_1554861793998"
                    tabindex="0"
                  >
                    <div class="x-dropdown-trigger">
                      <div class="dropdown-custom-trigger">
                        <div class="method-combo-trigger" @click="selectShow2">
                          <span>{{ selectState2 }}</span>
                          <i class="x-icon iconfont-fx-pc icon-arrow-down"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="filter-content">
                <el-select
                  size="small"
                  clearable
                  style="width: 100%"
                  v-model="inputValue1"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in driverData"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </div>
            </div>
          </div>
          <!-- 驾驶员各月违章统计 -->
          <div
            class="fx-dash-container dash-widget"
            data-source="_widget_1554860887934#5cad4b497bad643c816cd39b@629d6ed4868b39000859f3c1"
            style="top: 102px; left: 20px; width: 750px; height: 290px"
          >
            <div class="container-header">
              <div class="header-operate">
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-export"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-async"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-sort"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-enlarge"></i>
                </div>
              </div>
              <div class="header-title" title="驾驶员各月违章统计">
                驾驶员各月违章统计
              </div>
            </div>
            <div class="container-content">
              <div class="fx-pivot-table dash-custom-pivot-table-undefined">
                <el-table
                  :data="tableData"
                  border
                  style="width: 100%"
                  height="193"
                >
                  <el-table-column
                    prop="violationName"
                    fixed
                    label="违章人"
                    width="180"
                  ></el-table-column>
                  <el-table-column
                    fixed
                    prop="violationTime"
                    label="违章日期"
                  ></el-table-column>
                  <el-table-column prop="" label="违章次数">1</el-table-column>
                  <el-table-column
                    prop="violationFine"
                    label="罚款"
                  ></el-table-column>
                  <el-table-column
                    prop="violationPoint"
                    label="扣分"
                  ></el-table-column>
                </el-table>
                <Paging
                  class="paging"
                  :pageSize="pageSize"
                  :currentPage4="currentPage4"
                  @handleCurrentChange="handleCurrentChange"
                  @handleSizeChange="handleSizeChange"
                  :total="filmDataLength"
                  :disabled="disabled"
                ></Paging>
              </div>
            </div>
          </div>
          <!-- 驾驶员历史违章次数 -->
          <div
            class="fx-dash-container dash-widget"
            data-source="_widget_1554860989369#5cad4b497bad643c816cd39b@629d6ed4868b39000859f3c1"
            style="top: 102px; left: 785px; width: 900px; height: 290px"
          >
            <div class="container-header">
              <div class="header-operate">
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-export"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-async"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-sort"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-enlarge"></i>
                </div>
              </div>
              <div class="header-title" title="驾驶员历史违章次数">
                驾驶员历史违章次数
              </div>
            </div>
            <div class="container-content">
              <div class="fx-one-dimension-metric">
                <div class="line sum">
                  <div class="left">计数</div>
                  <div class="right">{{ violationAllNum }}</div>
                </div>
                <div
                  class="line number"
                  v-for="item in violationNum"
                  :key="item.name"
                >
                  <div class="left">{{ item.name }}</div>
                  <div class="right">{{ item.num }}</div>
                </div>
              </div>
            </div>
          </div>
          <!-- 违章类型 -->
          <div
            class="fx-dash-container dash-widget"
            data-source="_widget_1554861057229#5cad4b497bad643c816cd39b@629d6ed4868b39000859f3c1"
            style="top: 702px; left: 20px; width: 750px; height: 290px"
          >
            <div class="container-header">
              <div class="header-operate">
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-async"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-sort"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-enlarge"></i>
                </div>
              </div>
              <div class="header-title" title="违章类型">违章类型</div>
            </div>
            <div class="container-content">
              <div
                class="fx-dash-chart"
                vancharts_index_="vancharts_index_0"
                style="
                  overflow: hidden;
                  user-select: none;
                  touch-action: manipulation;
                  -webkit-user-drag: none;
                  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
                "
              >
                <div
                  id="myChart"
                  :style="{ width: '750px', height: '250px' }"
                ></div>
              </div>
            </div>
          </div>
          <!-- 车队历史违章次数 -->
          <div
            class="fx-dash-container dash-widget"
            data-source="_widget_1554862061633#5cad4b497bad643c816cd39b@629d6ed4868b39000859f3c1"
            style="top: 402px; left: 785px; width: 900px; height: 290px"
          >
            <div class="container-header">
              <div class="header-operate">
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-export"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-async"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-sort"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-enlarge"></i>
                </div>
              </div>
              <div class="header-title" title="车队历史违章次数">
                车队历史违章次数
              </div>
            </div>
            <div class="container-content">
              <div class="fx-one-dimension-metric">
                <div class="line sum">
                  <div class="left">计数</div>
                  <div class="right">{{ fleetAllNum }}</div>
                </div>
                <div
                  class="line number"
                  v-for="item in fleetNum"
                  :key="item.name"
                >
                  <div class="left">{{ item.name }}</div>
                  <div class="right">{{ item.num }}</div>
                </div>
              </div>
            </div>
          </div>
          <!-- 车队各月违章统计 -->
          <div
            class="fx-dash-container dash-widget"
            data-source="_widget_1554862155482#5cad4b497bad643c816cd39b@629d6ed4868b39000859f3c1"
            style="top: 402px; left: 20px; width: 750px; height: 290px"
          >
            <div class="container-header">
              <div class="header-operate">
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-export"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-async"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-sort"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-enlarge"></i>
                </div>
              </div>
              <div class="header-title" title="车队各月违章统计">
                车队各月违章统计
              </div>
            </div>
            <div class="container-content">
              <div class="fx-pivot-table dash-custom-pivot-table-undefined">
                <el-table
                  :data="tableData1"
                  border
                  style="width: 100%"
                  height="193"
                >
                  <el-table-column
                    prop="violationFleet"
                    fixed
                    label="所属车队"
                    width="180"
                  ></el-table-column>
                  <el-table-column
                    fixed
                    prop="violationTime"
                    label="违章日期"
                  ></el-table-column>
                  <el-table-column
                    prop="violationFine"
                    label="违章次数"
                  ></el-table-column>
                </el-table>
                <Paging
                  :pageSize="pageSize1"
                  :currentPage1="currentPage1"
                  @handleCurrentChange="handleCurrentChange1"
                  @handleSizeChange="handleSizeChange1"
                  :total="filmDataLength"
                ></Paging>
              </div>
            </div>
          </div>
          <!-- 各月违章次数 -->
          <div
            class="fx-dash-container dash-widget"
            data-source="_widget_1554862292107#5cad4b497bad643c816cd39b@629d6ed4868b39000859f3c1"
            style="top: 702px; left: 785px; width: 900px; height: 290px"
          >
            <div class="container-header">
              <div class="header-operate">
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-async"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-sort"></i>
                </div>
                <div class="operate-btn">
                  <i class="x-icon iconfont-fx-pc icon-enlarge"></i>
                </div>
              </div>
              <div class="header-title" title="各月违章次数">各月违章次数</div>
            </div>
            <div class="container-content">
              <div
                class="fx-dash-chart"
                vancharts_index_="vancharts_index_1"
                style="
                  overflow: hidden;
                  user-select: none;
                  touch-action: manipulation;
                  -webkit-user-drag: none;
                  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
                "
              >
                <div
                  id="myChart1"
                  :style="{ width: '750px', height: '250px' }"
                ></div>
              </div>
            </div>
          </div>
          <!-- 筛选 -->
          <div
            class="fx-dash-container dash-widget"
            data-source="_widget_1554861794002#5cad4b497bad643c816cd39b@629d6ed4868b39000859f3c1"
            style="top: 12px; left: 1380px; width: 305px; height: 80px"
          >
            <div class="fx-dash-filter-btn" @click="screen">
              <button
                class="x-button size-normal style-primary dash-custom-filter-btn-undefined"
                style="line-height: 80px"
              >
                <span>筛选</span>
              </button>
            </div>
          </div>
          <Select
            v-show="isSelectShow"
            :selectLeft="selectLeft"
            :selectTop="selectTop"
            :selectType="selectType"
          ></Select>
          <div class="dash-gap" style="top: 992px; height: 10px"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Select from '@/components/Select';
import Paging from '@/components/Paging';
import { getViolationData, getDriverData, getFleetData } from '@/api/chen-api';
import * as echarts from 'echarts';
export default {
  // import引入的组件需要注入到对象中才能使用
  components: {
    Select,
    Paging,
  },
  data() {
    // 这里存放数据
    return {
      isSelectShow: false,
      isFilterShow: false,
      isTimeShow: false,
      selectLeft: 99,
      selectTop: 52,
      selectType: null,
      selectState: '选择时间',
      selectState1: '等于',
      selectState2: '等于',
      timeValue: '',
      inputValue: '',
      inputValue1: '',
      driverData: [],
      fleetData: [],
      tableData: [],
      tableData1: [],
      tableDataAll: [],
      // 分页
      currentPage4: 1,
      pageSize: 4,
      tableDataLength: 20,
      disabled: true,
      filmDataLength: null,
      // 分页1
      currentPage1: 1,
      pageSize1: 4,
      tableDataLength: 20,
      disabled: true,
      filmDataLength: null,
    };
  },
  computed: {
    // 驾驶员历史违章次数
    violationNum() {
      let obj = this.tableDataAll.reduce((pre, next) => {
        const name = next.violationName;
        if (pre[name] === undefined) {
          pre[name] = 1;
        } else {
          pre[name]++;
        }
        return pre;
      }, {});
      obj = Object.keys(obj).map((item) => {
        return { name: item, num: obj[item] };
      });
      return obj;
    },
    violationAllNum() {
      const allNum = this.violationNum.reduce((prev, next) => {
        return prev + next.num;
      }, 0);
      return allNum;
    },
    // 车队历史违章次数
    fleetNum() {
      let obj = this.tableDataAll.reduce((pre, next) => {
        const name = next.violationFleet;
        if (pre[name] === undefined) {
          pre[name] = 1;
        } else {
          pre[name]++;
        }
        return pre;
      }, {});
      obj = Object.keys(obj).map((item) => {
        return { name: item, num: obj[item] };
      });
      return obj;
    },
    fleetAllNum() {
      const allNum = this.violationNum.reduce((prev, next) => {
        return prev + next.num;
      }, 0);
      return allNum;
    },
    // 违章项目
    violationProject() {
      return 1;
    },
  },
  watch: {},
  methods: {
    selectShow() {
      this.isSelectShow = !this.isSelectShow;
      this.isFilterShow = false;
      this.selectLeft = 99;
      this.selectTop = 52;
      this.selectType = 0;
    },
    selectShow1() {
      this.isSelectShow = !this.isSelectShow;
      this.isFilterShow = false;
      this.selectLeft = 607;
      this.selectTop = 52;
      this.selectType = 1;
    },
    selectShow2() {
      this.isSelectShow = !this.isSelectShow;
      this.isFilterShow = false;
      this.selectLeft = 1015;
      this.selectTop = 52;
      this.selectType = 2;
    },
    screen() {
      this.currentPage4 = 1
      this.currentPage1 = 1
      const obj = {
        selectState: this.selectState,
        selectState1: this.selectState1,
        selectState2: this.selectState2,
        timeValue: this.timeValue,
        inputValue: this.inputValue,
        inputValue1: this.inputValue1,
      };
      this.getViolationData();
      // getViolationData({ ...obj, screen: 'screen' }).then((res) => {
      //   this.tableData = res.map((item) => {
      //     return {
      //       ...item,
      //       violationTime: new Date(item.violationTime).toLocaleDateString(),
      //     };
      //   });
      // });
    },
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      console.log(rowIndex, columnIndex);
      if (columnIndex === 0) {
        if (rowIndex % 3 === 0) {
          return {
            rowspan: 3,
            colspan: 1,
          };
        } else {
          return {
            rowspan: 0,
            colspan: 0,
          };
        }
      }
    },
    //分页
    handleCurrentChange(val) {
      // 当前页
      this.currentPage4 = val;
      this.getViolationData();
    },
    handleSizeChange(val) {
      // 每页显示多少条
      this.pageSize = val;
      this.currentPage4 = 1;
      this.getViolationData();
    },
    // 分页1
    handleCurrentChange1(val) {
      // 当前页
      this.currentPage1 = val;
      this.getViolationData();
    },
    handleSizeChange1(val) {
      // 每页显示多少条
      this.pageSize1 = val;
      this.currentPage1 = 1;
      this.getViolationData();
    },
    drawLine() {
      const myChart = echarts.init(document.getElementById('myChart'));
      const myChart1 = echarts.init(document.getElementById('myChart1'));
      const obj = this.tableDataAll.reduce((pre, next) => {
        const name = next.violationProject;
        if (pre[name] === undefined) {
          pre[name] = 1;
        } else {
          pre[name]++;
        }
        return pre;
      }, {});
      let obj1 = this.tableDataAll
        .map((item) => {
          const year = new Date(item.violationTime).getFullYear();
          const month = new Date(item.violationTime).getMonth();
          return {
            ...item,
            violationTime: year + '年' + (+month + 1) + '月',
          };
        })
        .reduce((pre, next) => {
          const name = next.violationTime;
          if (pre[name] === undefined) {
            pre[name] = 1;
          } else {
            pre[name]++;
          }
          return pre;
        }, {});
      obj1 = Object.keys(obj1).map((item) => {
        return { name: item, num: obj1[item] };
      });
      console.log(obj1);
      const option = {
        title: {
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
              { value: obj['超速'], name: '超速' },
              { value: obj['超载'], name: '超载' },
              { value: obj['闯红灯'], name: '闯红灯' },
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
      const option1 = {
        xAxis: {
          type: 'category',
          data: obj1.map((item) => item.name),
        },
        yAxis: {
          type: 'value',
        },
        series: [
          {
            data: obj1.map((item) => item.num),
            type: 'bar',
          },
        ],
      };
      option && myChart.setOption(option);
      option1 && myChart1.setOption(option1);
    },
    getViolationData() {
      const DATA = {
        nowPageSize: this.currentPage4,
        nowPageNum: this.pageSize,
        nowPageSize1: this.currentPage1,
        nowPageNum1: this.pageSize1,
        selectState: this.selectState,
        selectState1: this.selectState1,
        selectState2: this.selectState2,
        timeValue: this.timeValue,
        inputValue: this.inputValue,
        inputValue1: this.inputValue1,
        screenType: this.screenType,
        // searchContext: this.formInline.searchContext,
      };
      getViolationData(DATA).then((res) => {
        this.filmDataLength = res.TotalNum;
        let arr = [];
        this.tableData = res.violationData.map((item) => {
          return {
            ...item,
            violationTime: new Date(item.violationTime).toLocaleDateString(),
          };
        });
        // .reduce((pre, next, index) => {
        //   if (index === 1) {
        //     console.log(arr);

        //     arr.push({ ...pre, num: 1 });
        //   } else {
        //     console.log(arr);
        //     if (arr[pre.length - 1]['violationTime'] !== next['violationTime']) {
        //       arr.push({ ...next, num: 1 });
        //     } else {
        //       arr[pre.length - 1]['num']++;
        //     }
        //   }
        //   return arr;
        // });

        this.tableData1 = res.violationData0.map((item) => {
          return {
            ...item,
            violationTime: new Date(item.violationTime).toLocaleDateString(),
          };
        });
        this.tableDataAll = res.violationDataAll;
        this.drawLine();
      });
    },
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.getViolationData();
    getDriverData().then((res) => {
      this.driverData = res.map((item) => {
        return { value: item.driverName };
      });
    });
    getFleetData().then((res) => {
      this.fleetData = res.map((item) => {
        return { value: item.carName };
      });
    });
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
@import '../1.css';
@import '../2.css';
.paging {
  margin-top: 10px;
}
</style>
