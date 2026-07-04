<template>
  <div class="box">
    <div class="body-content" style="left: 280px">
      <div class="fx-dashboard-entry-view">
        <div class="content-header">
          <div class="entry-name" title="车辆违章记录">车辆违章记录</div>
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
              data-source="_widget_1554366021073#5ca5be440cf4db79bf26854c@629d6ed4868b39000859f3c1"
              style="top: 12px; left: 20px; width: 500px; height: 80px"
            >
              <div class="fx-dash-filter">
                <div class="filter-head">
                  <div class="head-label">违章日期</div>
                  <div class="head-method">
                    <div
                      class="x-combo dash-custom-method-undefined-_widget_1554366021073"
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
            <!-- 车牌号码 -->
            <div
              class="fx-dash-container dash-widget"
              data-source="_widget_1554366021086#5ca5be440cf4db79bf26854c@629d6ed4868b39000859f3c1"
              style="top: 12px; left: 530px; width: 412.5px; height: 80px"
            >
              <div class="fx-dash-filter">
                <div class="filter-head">
                  <div class="head-label">车牌号码</div>
                  <div class="head-method">
                    <div
                      class="x-combo dash-custom-method-undefined-_widget_1554366021086"
                      tabindex="0"
                    >
                      <div class="x-dropdown-trigger">
                        <div class="dropdown-custom-trigger">
                          <div
                            class="method-combo-trigger"
                            @click="selectShow1"
                          >
                            <span>{{ selectState1 }}</span>
                            <i
                              class="x-icon iconfont-fx-pc icon-arrow-down"
                            ></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="filter-content">
                  <el-select
                    v-if="selectState1 === '等于任意一个'"
                    size="small"
                    style="width: 100%"
                    v-model="inputValue"
                    multiple
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="(item,index) in carNumData"
                      :key="index"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                  <el-select
                    v-else
                    clearable
                    size="small"
                    style="width: 100%"
                    v-model="inputValue"
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="item in carNumData"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </div>
              </div>
            </div>
            <!-- 违章人 -->
            <div
              class="fx-dash-container dash-widget"
              data-source="_widget_1554366021097#5ca5be440cf4db79bf26854c@629d6ed4868b39000859f3c1"
              style="top: 12px; left: 955px; width: 412.5px; height: 80px"
            >
              <div class="fx-dash-filter">
                <div class="filter-head">
                  <div class="head-label">违章人</div>
                  <div class="head-method">
                    <div
                      class="x-combo dash-custom-method-undefined-_widget_1554366021097"
                      tabindex="0"
                    >
                      <div class="x-dropdown-trigger">
                        <div class="dropdown-custom-trigger">
                          <div
                            class="method-combo-trigger"
                            @click="selectShow2"
                          >
                            <span>{{ selectState2 }}</span>
                            <i
                              class="x-icon iconfont-fx-pc icon-arrow-down"
                            ></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="filter-content">
                  <el-select
                    v-if="selectState2 === '等于任意一个'"
                    size="small"
                    style="width: 100%"
                    v-model="inputValue1"
                    multiple
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="item in driverData"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                  <el-select
                    clearable 
                    v-else
                    size="small"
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
            <!-- 表格 -->
            <div
              class="fx-dash-container dash-widget"
              data-source="_widget_1554366031639#5ca5be440cf4db79bf26854c@629d6ed4868b39000859f3c1"
              style="top: 102px; left: 20px; width: 1664px; height: 515px"
            >
              <div class="container-header">
                <div class="header-operate">
                  <div class="operate-btn">
                    <i
                      class="x-icon iconfont-fx-pc icon-async"
                      @click="refresh"
                    ></i>
                  </div>
                  
                </div>
                <div class="header-title" title="违章记录">违章记录</div>
              </div>
              <div class="container-content">
                <div
                  class="fx-dash-data-table dash-custom-data-table-undefined"
                >
                  <div class="table-wrapper">
                    <div
                      class="
                        config-row-height-table
                        table-row-auto-height
                        has-cell-border
                        striped
                      "
                    >
                      <div class="virtual-table-wrapper">
                        <el-table
                          :data="tableData"
                          border
                          style="width: 100%"
                          height="418"
                          @row-click="rowClick"
                        >
                          <el-table-column
                            fixed
                            prop="violationTime"
                            label="违章日期"
                          ></el-table-column>
                          <el-table-column
                            fixed
                            prop="violationCarNum"
                            label="车牌号码"
                          ></el-table-column>
                          <el-table-column
                            fixed
                            prop="violationFleet"
                            label="所属车队"
                          ></el-table-column>
                          <el-table-column
                            prop="violationName"
                            fixed
                            label="违章人"
                            width="180"
                          ></el-table-column>

                          <el-table-column
                            prop="violationProject"
                            label="违章项目"
                          ></el-table-column>
                          <el-table-column
                            prop="violationPlace"
                            label="违章地点"
                          ></el-table-column>
                          <el-table-column
                            prop="violationFine"
                            label="罚款"
                          ></el-table-column>
                          <el-table-column
                            prop="violationPoint"
                            label="扣分"
                          ></el-table-column>
                        </el-table>
                      </div>

                      <div class="column-resize-line"></div>
                    </div>
                  </div>
                  <div class="fx-table-row-height-config has-border">
                    <div class="fx-table-row-height-content">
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
              </div>
            </div>
            <!-- 筛选 -->
            <div
              class="fx-dash-container dash-widget"
              data-source="_widget_1554366021101#5ca5be440cf4db79bf26854c@629d6ed4868b39000859f3c1"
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
            <div class="dash-gap" style="top: 617px; height: 10px"></div>
          </div>
        </div>
      </div>
    </div>
    <MyAlert v-if="isMyAlertShow" :rowData="rowData" :num="num"></MyAlert>
  </div>
</template>

<script>
import {
  getViolationData1,
  getCarNumData,
  getDriverData,
} from '@/api/chen-api';
import Select from '@/components/Select';
import Paging from '@/components/Paging';
import MyAlert from '@/components/MyAlert';
export default {
  // import引入的组件需要注入到对象中才能使用
  components: {
    Paging,
    Select,
    MyAlert,
  },
  data() {
    // 这里存放数据
    return {
      isSelectShow: false,
      isMyAlertShow: false,
      selectLeft: 99,
      selectTop: 52,
      selectType: null,
      selectState: '选择时间',
      selectState1: '等于',
      selectState2: '等于',
      timeValue: '',
      inputValue: [],
      inputValue1: [],
      screenType: '',
      options: [],
      tableData: [],
      tableData1: [],
      carNumData: [],
      driverData: [],
      rowData: {},
      num: null,
      // 分页
      currentPage4: 1,
      pageSize: 4,
      tableDataLength: 20,
      disabled: true,
      filmDataLength: null,
    };
  },
  computed: {},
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
    rowClick(row, column, e) {
      console.log(row, column, e);
      this.isMyAlertShow = true;
      this.rowData = row;
    },
    getViolationData() {
      const DATA = {
        nowPageSize: this.currentPage4,
        nowPageNum: this.pageSize,
        selectState: this.selectState,
        selectState1: this.selectState1,
        selectState2: this.selectState2,
        timeValue: this.timeValue,
        inputValue: this.inputValue,
        inputValue1: this.inputValue1,
        screenType: this.screenType,
        // searchContext: this.formInline.searchContext,
      };
      getViolationData1(DATA).then((res) => {
        console.log(res.violationData);
        this.filmDataLength = res.TotalNum;
        this.tableData = res.violationData.map((item) => {
          return {
            ...item,
            violationTime: new Date(item.violationTime).toLocaleString(),
          };
        });
        this.tableData1 = res.violationData1.map((item) => {
          return {
            ...item,
            violationTime: new Date(item.violationTime).toLocaleString(),
          };
        });
      });
    },
    // 分页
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
    // 筛选
    screen() {
      this.currentPage4 = 1;
      this.screenType = 'screen';
      this.getViolationData();
    },
    //刷新
    refresh() {
      this.currentPage4 = 1;
      this.timeValue = '';
      this.inputValue = [];
      this.inputValue1 = [];
      this.getViolationData();
    },
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.getViolationData();
    getCarNumData().then((res) => {
      this.carNumData = res.map((item) => {
        return { value: item.carNum };
      });
      console.log(this.carNumData);
    });
    getDriverData().then((res) => {
      this.driverData = res.map((item) => {
        return { value: item.driverName };
      });
      console.log(this.driverData);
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
/*@import url(); 引入公共css类*/
@import '../1.css';
@import '../2.css';
.paging {
  margin-top: 20px;
}
</style>
