<!-- Dom模板 -->
<template>
  <div>
    <!-- 头部内容 -->
    <div class="top">
      <el-dropdown class="pull-down topCang" trigger="click">
        <span class="el-dropdown-link">
          <i class="el-icon-s-order"></i>
          {{ value1 }}
          <i class="el-icon-arrow-down el-icon--right"></i>
        </span>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item
            icon="el-icon-s-order"
            style="left: 215px"
            v-for="item in options1"
            :key="item.value"
            @click.native="setVal1(item.value)"
          >
            {{ item.value }}
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
    <!-- 提交内容 -->
    <div v-if="value1 == '直接提交数据'" class="tijiaoBox">
      <div class="hangDiv">
        <div :class="telFlag ? 'Coldiv ColdivBack aaa' : 'Coldiv aaa'">
          <div class="smDiv">
            <p>
              <span class="xinghao">*</span>
              车牌号码
            </p>
            <el-input
              class="inline-input"
              v-model="telValue"
              placeholder="请输入内容"
              @input="querySearch"
              @focus="tkFlag = true"
              @blur="telFun"
            ></el-input>
            <div v-if="tkFlag" :class="tkFlag ? 'xsDiv' : 'ycDiv'">
              <div v-for="(item, index) in restaurants" :key="index">
                <p @click="setTkVal(item)">{{ item.clPhone }}</p>
              </div>
            </div>
            <p class="wapP" v-if="telFlag">此项为必选项</p>
          </div>
        </div>
        <div :class="dateFlag ? 'Coldiv ColdivBack' : 'Coldiv'">
          <div class="smDiv">
            <p>
              <span class="xinghao">*</span>
              加油日期
            </p>
            <el-date-picker
              @blur="dateFun"
              format="yyyy-MM-ddHH:mm:ss"
              value-format="yyyy-MM-dd HH:mm:ss"
              v-model="dateValue"
              type="date"
              placeholder="选择日期"
            ></el-date-picker>
            <p class="wapP" v-if="dateFlag">此项为必选项</p>
          </div>
        </div>
      </div>

      <div class="hangDiv">
        <div :class="bmFlag ? 'Coldiv ColdivBack  aaa' : 'Coldiv aaa '">
          <div class="smDiv">
            <p>车辆所属部门</p>
            <el-input
              v-model="BMvalue"
              :disabled="BMvalue ? true : false"
              placeholder="暂无内容"
            ></el-input>
            <p class="wapP" v-if="bmFlag">此项为必选项</p>
          </div>
        </div>
        <div :class="patFlag ? 'Coldiv ColdivBack' : 'Coldiv '">
          <div class="smDiv">
            <p>
              <span class="xinghao">*</span>
              付款方式
            </p>
            <el-select v-model="patvalue">
              <el-option
                v-for="item in patmentType"
                :key="item.value"
                :label="item.value"
                :value="item.value"
              ></el-option>
            </el-select>
            <p class="wapP" v-if="patFlag">此项为必选项</p>
          </div>
        </div>
      </div>

      <div class="hangDiv">
        <div :class="ykFlag ? 'Coldiv ColdivBack  aaa' : 'Coldiv aaa '">
          <div class="smDiv">
            <p>
              <span class="xinghao">*</span>
              油卡号码
            </p>
            <el-input
              v-model="ykvalue"
              :disabled="ykvalue ? true : false"
              placeholder="暂无内容"
            ></el-input>
            <p class="wapP" v-if="ykFlag">此项为必选项</p>
          </div>
        </div>
        <div :class="yeFlag ? 'Coldiv ColdivBack' : 'Coldiv '">
          <div class="smDiv">
            <p>
              <span class="xinghao">*</span>
              当前余额
            </p>
            <el-input
              v-model="yeInput"
              :disabled="yeInput ? true : false"
              placeholder="暂无内容"
            ></el-input>
            <p class="wapP" v-if="yeFlag">此项为必选项</p>
          </div>
        </div>
      </div>

      <div class="hangDiv">
        <div :class="yTypeFlag ? 'Coldiv ColdivBack  aaa' : 'Coldiv aaa '">
          <div class="smDiv">
            <p>
              <span class="xinghao">*</span>
              油品类型
            </p>
            <el-select v-model="yTypeVal">
              <el-option
                v-for="item in yTypeOpt"
                :key="item.value"
                :label="item.value"
                :value="item.value"
              ></el-option>
            </el-select>
            <p class="wapP" v-if="yTypeFlag">此项为必选项</p>
          </div>
        </div>
        <div :class="youFlag ? 'Coldiv ColdivBack' : 'Coldiv '">
          <div class="smDiv">
            <p>
              <span class="xinghao">*</span>
              油品单价（元/RMB）
            </p>
            <el-input
              v-model="youVal"
              placeholder="0￥"
              @blur="youFun"
            ></el-input>
            <p class="wapP" v-if="youFlag">此项为必选项</p>
          </div>
        </div>
      </div>

      <div class="hangDiv">
        <div :class="jiayFlag ? 'Coldiv ColdivBack  aaa' : 'Coldiv aaa '">
          <div class="smDiv">
            <p>
              <span class="xinghao">*</span>
              加油金额
            </p>
            <el-input
              v-model="jiayVal"
              placeholder="暂无内容"
              @blur="jyMonFun"
            ></el-input>
            <p class="wapP" v-if="jiayFlag">此项为必选项</p>
          </div>
        </div>
        <div :class="jiaLFlag ? 'Coldiv ColdivBack' : 'Coldiv '">
          <div class="smDiv">
            <p>加油量（升/L）</p>
            <el-input
              v-model="jiaLval"
              placeholder="暂无内容"
              @blur="liangFun"
            ></el-input>
            <p class="wapP" v-if="jiaLFlag">此项为必选项</p>
          </div>
        </div>
      </div>

      <div class="hangDiv">
        <div :class="personFlag ? 'Coldiv ColdivBack  aaa' : 'Coldiv aaa '">
          <div class="smDiv">
            <p>经手人</p>
            <el-select v-model="personVal">
              <el-option
                v-for="item in personOpt"
                :key="item.perosn"
                :label="item.perosn"
                :value="item.perosn"
              ></el-option>
            </el-select>
            <p class="wapP" v-if="personFlag">此项为必选项</p>
          </div>
        </div>
        <div :class="yeFlag ? 'Coldiv ColdivBack' : 'Coldiv '">
          <div class="smDiv">
            <p>备注</p>
            <textarea
              v-model="beizhu"
              name=""
              id=""
              cols="75"
              rows="10"
            ></textarea>
          </div>
        </div>
      </div>
      <div>
        <el-button type="success" class="tjBtn" @click="ykTjFun">
          提交
        </el-button>
      </div>
    </div>

    <!-- 查看内容 -->
    <div v-if="value1 == '查看全部数据'">
      <div class="tooltipDiv2">
        <!-- <el-tooltip  class="item" effect="dark" content="筛选条件" placement="bottom"><i class="el-icon-search"></i> </el-tooltip>
        <el-tooltip  class="item" effect="dark" content="排序" placement="bottom"><i class="el-icon-s-fold"></i> </el-tooltip>
        <el-tooltip  class="item" effect="dark" content="显示字段" placement="bottom"><i class="el-icon-set-up"></i> </el-tooltip> -->
        <el-tooltip
          class="item"
          effect="dark"
          content="刷新"
          placement="bottom"
        >
          <i @click="Cancel" class="el-icon-refresh"></i>
        </el-tooltip>
        <!-- <el-tooltip v-if="fullFlag == true" class="item" effect="dark" content="全屏" placement="bottom"><i class="el-icon-full-screen"></i> </el-tooltip>
        <el-tooltip v-if="fullFlag == false" class="item" effect="dark" content="缩小" placement="bottom"><i class="el-icon-aim"></i> </el-tooltip> -->
      </div>
      <div class="mainDiv">
        <div>
          <el-table
            class="tableDiv"
            :stripe="true"
            :header-cell-style="{
              background: 'rgba(234,234,234)',
              color: '#606266',
            }"
            height="700px"
            size="medium"
            :border="true"
            :row-style="
              hangIndex == 2
                ? { height: '60px' }
                : hangIndex == 1
                ? { height: '80px' }
                : { height: '100px' }
            "
            :cell-style="{ padding: '0px' }"
            ref="multipleTable"
            :data="tableData.slice((page - 1) * size, page * size)"
            tooltip-effect="dark"
            style="width: 100%"
            @selection-change="handleSelectionChange"
          >
            <el-table-column
              align="center"
              prop="clPhone"
              label="车牌号码"
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              label="加油日期"
              ortable
              width="220"
              prop="jyData"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="clBuMen"
              label="车辆所属部门"
              width="160"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="payType"
              label="付款方式"
              width="160"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="ykTel"
              label="油卡号码"
              width="180"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="ykYe"
              label="当前余额"
              ortable
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="yType"
              label="油品类型"
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="yPay"
              label="油品单价(元/RMB)"
              ortable
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyMoney"
              label="加油金额"
              ortable
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyLiang"
              label="加油量(升/L)"
              ortable
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyPerson"
              label="经手人"
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyBeizhu"
              label="备注"
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyPerson"
              label="提交人"
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyTjTime"
              label="提交时间"
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyTjTime"
              label="更新时间"
              width="220"
            ></el-table-column>
          </el-table>
        </div>
        <div class="fenyeDiv">
          <div>
            <el-tooltip
              class="item hangItem"
              effect="dark"
              content="表格行高"
              placement="bottom"
            >
              <i @click="setHang" class="el-icon-c-scale-to-original"></i>
            </el-tooltip>
            <div class="hanggao" v-if="hangFlag">
              <p
                v-for="(item, index) in hangList"
                :key="index"
                :class="hangIndex === index ? 'active' : ''"
                @click="
                  hangIndex = index;
                  hangFlag = false;
                "
              >
                <i class="el-icon-c-scale-to-original iPO"></i>
                <span>{{ item.val }}</span>
              </p>
            </div>
          </div>
          <div>
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              :current-page="page"
              :page-size="size"
              :page-sizes="[5, 10, 20]"
              layout="total, sizes, prev, pager, next, jumper"
              :total="tableData.length"
            ></el-pagination>
          </div>
        </div>
      </div>
    </div>

    <!-- 编辑内容 -->
    <div v-if="value1 == '编辑全部数据'">
      <div class="topDiv">
        <!-- 顶部左侧 -->
        <div class="topLeftDiv">
          <el-button type="success" class="tjBtn" @click="addAlert">
            <i class="el-icon-plus"></i>
            添加
          </el-button>
          <span @click="daochu"><i class="el-icon-upload2">导出</i></span>
          <span @click="delAll"><i class="el-icon-delete">删除</i></span>
          <!-- <span><i class="el-icon-time">操作记录</i> </span> -->
        </div>
        <!-- 顶部右侧 -->
        <div class="tooltipDiv">
          <!-- <el-tooltip  class="item" effect="dark" content="筛选条件" placement="bottom"><i class="el-icon-search"></i> </el-tooltip>
            <el-tooltip  class="item" effect="dark" content="排序" placement="bottom"><i class="el-icon-s-fold"></i> </el-tooltip>
            <el-tooltip  class="item" effect="dark" content="显示字段" placement="bottom"><i class="el-icon-set-up"></i> </el-tooltip> -->
          <el-tooltip
            class="item"
            effect="dark"
            content="刷新"
            placement="bottom"
          >
            <i @click="Cancel" class="el-icon-refresh"></i>
          </el-tooltip>
          <!-- <el-tooltip v-if="fullFlag == true" class="item" effect="dark" content="全屏" placement="bottom"><i class="el-icon-full-screen"></i> </el-tooltip>
            <el-tooltip v-if="fullFlag == false" class="item" effect="dark" content="缩小" placement="bottom"><i class="el-icon-aim"></i> </el-tooltip> -->
        </div>
      </div>
      <div class="mainDiv">
        <div>
          <el-table
            class="tableDiv"
            :stripe="true"
            :header-cell-style="{
              background: 'rgba(234,234,234)',
              color: '#606266',
            }"
            height="700px"
            size="medium"
            :border="true"
            :row-style="
              hangIndex == 2
                ? { height: '60px' }
                : hangIndex == 1
                ? { height: '80px' }
                : { height: '100px' }
            "
            :cell-style="{ padding: '0px' }"
            ref="multipleTable"
            :data="tableData.slice((page - 1) * size, page * size)"
            tooltip-effect="dark"
            style="width: 100%"
            @selection-change="handleSelectionChange"
          >
            <el-table-column
              align="center"
              prop="clPhone"
              label="车牌号码"
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              label="加油日期"
              sortable
              width="220"
              prop="jyData"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="clBuMen"
              label="车辆所属部门"
              width="160"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="payType"
              label="付款方式"
              width="160"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="ykTel"
              label="油卡号码"
              sortable
              width="180"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="ykYe"
              label="当前余额"
              sortable
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="yType"
              label="油品类型"
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="yPay"
              label="油品单价(元/RMB)"
              sortable
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyMoney"
              label="加油金额"
              sortable
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyLiang"
              label="加油量(升/L)"
              sortable
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyPerson"
              label="经手人"
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyBeizhu"
              label="备注"
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyPerson"
              label="提交人"
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyData"
              label="提交时间"
              sortable
              width="220"
            ></el-table-column>
            <el-table-column
              align="center"
              prop="jyData"
              label="更新时间"
              sortable
              width="220"
            ></el-table-column>
            <el-table-column
              label="操作"
              width="180"
              align="center"
              fixed="right"
            >
              <template slot-scope="scope">
                <!-- <el-button
                    size="mini"
                    @click="handleEdit(scope.$index, scope.row)">查看</el-button> -->
                <el-button
                  size="mini"
                  type="danger"
                  @click="handleDelete(scope.$index, scope.row)"
                >
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="fenyeDiv">
          <div>
            <el-tooltip
              class="item hangItem"
              effect="dark"
              content="表格行高"
              placement="bottom"
            >
              <i @click="setHang" class="el-icon-c-scale-to-original"></i>
            </el-tooltip>
            <div class="hanggao" v-if="hangFlag">
              <p
                v-for="(item, index) in hangList"
                :key="index"
                :class="hangIndex === index ? 'active' : ''"
                @click="
                  hangIndex = index;
                  hangFlag = false;
                "
              >
                <i class="el-icon-c-scale-to-original iPO"></i>
                <span>{{ item.val }}</span>
              </p>
            </div>
          </div>
          <div>
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              :current-page="page"
              :page-size="size"
              :page-sizes="[5, 10, 20]"
              layout="total, sizes, prev, pager, next, jumper"
              :total="tableData.length"
            ></el-pagination>
          </div>
        </div>
      </div>
    </div>
    <el-dialog
      title="添加车辆加油信息"
      :visible.sync="dialogVisible"
      width="700"
      :before-close="handleClose"
      class="showAll_dialog"
      top="5vh"
    >
      <!-- 添加信息 -->
      <div class="main">
        <div class="content">
          <el-form
            :model="ruleForm"
            ref="ruleForm"
            label-width="100px"
            class="demo-ruleForm"
            :label-position="labelPosition"
          >
            <!-- 车牌号码 -->
            <el-form-item label="车牌号码" prop="carNum">
              <el-input
                class="inp"
                v-model="ruleForm.carNum"
                placeholder="请输入车牌号码"
              ></el-input>
            </el-form-item>
            <!-- 车辆所属部门 -->
            <el-form-item label="车辆所属部门" prop="carName">
              <el-input
                class="inp"
                v-model="ruleForm.carName"
                placeholder="请输入车辆所属部门"
              ></el-input>
            </el-form-item>
            <!-- 油卡号码 -->
            <el-form-item label="油卡号码" prop="ykTel">
              <el-input
                class="inp"
                v-model="ruleForm.ykTel"
                placeholder="请输入油卡号码"
              ></el-input>
            </el-form-item>
          </el-form>
        </div>
      </div>
      <!-- 提交 -->
      <div class="footer">
        <button class="submit" @click="submit(ruleForm)">提交</button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
// import a from './a'; // 引入组件
import Pageing from '@/components/Paging';
import * as API from '../../../../api/zb-api/index.js';
import ExportJsonExcel from 'js-export-excel';

export default {
  name: '',
  components: {
    // eslint-disable-next-line vue/no-unused-components
    Pageing,
  },
  data() {
    return {
      hangList: [
        {
          val: '高',
        },
        {
          val: '中',
        },
        {
          val: '低',
        },
      ],
      hangIndex: 2,
      hangFlag: false,
      multipleSelection: [],
      ykId: '',
      restaurants: '',
      tkFlag: false,
      page: 1, // 第几页
      size: 10, // 每页多少条
      // 提交内容的值
      telFlag: false,
      dateFlag: false,
      bmFlag: false,
      patFlag: false,
      ykFlag: false,
      yeFlag: false,
      yTypeFlag: false,
      jiayFlag: false,
      jiaLFlag: false,
      youFlag: false,
      fullFlag: true, // 是否全屏，false为全屏
      personFlag: false,

      telValue: '', // 车牌号
      dateValue: '', // 提交时间
      BMvalue: '', // 所属部门val
      patvalue: '', // 付款方式
      ykvalue: '', // 油卡val
      yeInput: '', // 当前余额val
      yTypeVal: '', // 油品类型
      jiayVal: '', // 加油金额
      jiaLval: '', // 加油量
      youVal: '', // 油品单价
      personVal: '', // 经手人
      beizhu: '',

      // 顶部数据
      value1: '直接提交数据',
      options1: [
        {
          value: '直接提交数据',
          label: '直接提交数据',
        },
        {
          value: '编辑全部数据',
          label: '编辑全部数据',
        },
        {
          value: '查看全部数据',
          label: '查看全部数据',
        },
      ],

      // 油卡号码数据
      options: [
        {
          value: '100023154254456',
          label: '100023154254456',
        },
        {
          value: '100023446484861',
          label: '100023446484861',
        },
        {
          value: '100023444556866',
          label: '100023444556866',
        },
        {
          value: '100023787651562',
          label: '100023787651562',
        },
      ],
      // 部门列表
      bmOptions: [{ value: '技术部' }, { value: '美术部' }],
      // 付款方式
      patmentType: [{ value: '油卡' }, { value: '现金' }],
      // 油卡号码
      ykOptions: [
        { value: '10010213555' },
        { value: '10010213556' },
        { value: '10010213557' },
        { value: '10010213558' },
      ],
      // 油品类型
      yTypeOpt: [{ value: '92#汽油' }, { value: '95#汽油' }],
      // 经手人
      personOpt: [{ perosn: '赵冰' }, { perosn: '王宁' }, { perosn: '刘子君' }],
      // 表格信息
      tableData: [],
      // 添加弹窗 开关
      dialogVisible: false,
      ruleForm: {
        carNum: '', // 车牌号码
        carName: '', // 车辆所属部门
        ykTel: '', // 油卡号
      },
      // 直接提交数据 !!!
      labelPosition: 'top', // 表单的对齐方式

      // 判断提交的是否重复
      telFal: false,
      clPon: false,
      exportExcelColumns: [
        'clPhone',
        'jyData',
        'clBuMen',
        'payType',
        'ykTel',
        'ykYe',
        'yType',
        'yPay',
        'jyMoney',
        'jyLiang',
        'jyPerson',
        'jyPerson',
        'jyTjTime',
        'jyTjTime',
        'jyBeizhu',
      ],
      exportExcelName: [
        '车牌号码',
        '加油日期',
        '车辆所属部门',
        '付款方式',
        '油卡号码',
        '当前余额',
        '油品类型',
        '油品单价(元/RMB)',
        '加油金额',
        '加油量(升/L)',
        '经手人',
        '提交人',
        '提交时间',
        '更新时间',
        '备注',
      ],
    };
  },
  // 生命周期 - 创建完成（访问当前this实例）
  created() {},
  // 生命周期 - 挂载完成（访问DOM元素）
  mounted() {
    API.getDate().then((res) => {
      this.tableData = res.data;
    });
  },
  // Vue方法定义
  methods: {
    Cancel() {
      this.tableData = [];
      setTimeout(() => {
        API.getDate().then((res) => {
          this.tableData = res.data;
        });
      }, 0);

      (this.page = 1), // 第几页
        (this.size = 10);
    },
    // 设置行高间距
    setHang() {
      this.hangFlag = !this.hangFlag;
      console.log(this.hangFlag);
    },
    // 导出全部数据
    daochu() {
      const title = '车辆加油登记表';
      const option = {};
      option.fileName = '车辆加油登记表';
      option.datas = [
        {
          sheetData: this.tableData,
          sheetName: title,
          sheetFilter: this.exportExcelColumns,
          sheetHeader: this.exportExcelName,
        },
      ];
      const toExcel = new ExportJsonExcel(option);
      toExcel.saveExcel();
      console.log('导出成功');
    },
    // 删除全部数据
    delAll() {
      this.$confirm('确定要删除全部信息嘛?', '温馨信息', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          await API.delAllCarPai();
          await API.getDate().then((res) => {
            this.tableData = res.data;
          });
          this.$message({
            type: 'success',
            message: '删除成功!',
          });
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除',
          });
        });
    },
    // 弹框添加车辆
    async submit(ruleForm) {
      if (ruleForm.ykTel !== '' && ruleForm.carNum !== '') {
        // eslint-disable-next-line array-callback-return
        this.tableData.filter((item, index) => {
          if (item.ykTel !== ruleForm.ykTel) {
            this.telFal = true;
            // eslint-disable-next-line eqeqeq
          } else if (item.ykTel == ruleForm.ykTel) {
            this.telFal = false;
            this.$message.error('油卡号已存在');
          }
        });
        // eslint-disable-next-line array-callback-return
        this.tableData.filter((item, index) => {
          if (item.clPhone !== ruleForm.carNum) {
            this.clPon = true;
            // eslint-disable-next-line eqeqeq
          } else if (item.clPhone == ruleForm.carNum) {
            this.clPon = false;
            this.$message.error('车牌号已存在');
            // alert('');
          }
        });
        // eslint-disable-next-line eqeqeq
      } else if (ruleForm.ykTel == '') {
        this.$message.error('请填写油卡号');
        // eslint-disable-next-line eqeqeq
      } else if (ruleForm.carNum == '') {
        this.$message.error('请填写车牌号');
        // eslint-disable-next-line eqeqeq
      } else if (ruleForm.carName == '') {
        this.$message.error('请填写车辆所属部门');
      }
      console.log(this.telFal, this.clPon);
      if (this.telFal && this.clPon && ruleForm.carName !== '') {
        await API.addCarPai({ ruleForm }).then((res) => {
          console.log(res);
          ruleForm.carNum = '';
          ruleForm.ykTel = '';
          ruleForm.carName = '';
        });
        this.dialogVisible = false;
        await API.getDate().then((res) => {
          this.tableData = res.data;
        });
      }
    },
    // 添加弹窗关闭按钮
    handleClose(done) {
      this.ruleForm.carNum = '';
      this.ruleForm.carName = '';
      this.ruleForm.ykTel = '';
      this.dialogVisible = false;
    },
    // 添加出弹窗
    addAlert() {
      this.dialogVisible = true;
    },
    // patFun() {
    //   // eslint-disable-next-line eqeqeq
    //   if (this.patvalue == '') {
    //     this.patFlag = true;
    //   } else {
    //     this.patFlag = false;
    //   }
    // },
    // 提交按钮
    ykTjFun() {
      const obj = {
        id: this.ykId,
        jyData: this.dateValue,
        jyPerson: this.personVal,
        ykYe: this.yeInput,
        clBuMen: this.BMvalue,
        payType: this.patvalue,
        yType: this.yTypeVal,
        jyLiang: this.jiaLval,
        yPay: this.youVal,
        jyBeizhu: this.beizhu,
        jyMoney: this.jiayVal,
      };
      console.log(obj);
      this.$confirm('确定要提交此信息嘛?', '提交信息', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          if (
            this.personVal !== '' &&
            this.telValue !== '' &&
            this.yeInput !== '' &&
            this.BMvalue !== '' &&
            this.ykvalue !== '' &&
            this.dateValue !== '' &&
            this.patvalue !== '' &&
            this.yTypeVal !== '' &&
            this.jiaLval !== '' &&
            this.youVal !== '' &&
            this.jiayVal !== ''
          ) {
            await API.clJy({ obj }).then((res) => {
              console.log(res);
            });
            await API.getDate().then((res) => {
              this.tableData = res.data;
            });
            this.personVal = ''; // 经手人
            this.telValue = ''; // 车牌号
            this.yeInput = ''; // 当前余额
            this.BMvalue = ''; // 部门
            this.ykvalue = ''; // 油卡号
            this.dateValue = ''; // 加油日期
            this.patvalue = ''; // 付款方式
            this.yTypeVal = ''; // 油品类型
            this.jiaLval = ''; // 加油量
            this.youVal = ''; // 油品单价
            this.beizhu = ''; // 备注
            this.jiayVal = ''; // 加油金额
            // this.telFlag = false;
            this.dateFlag = false;
            this.bmFlag = false;
            this.patFlag = false;
            this.ykFlag = false;
            this.yeFlag = false;
            this.yTypeFlag = false;
            this.jiayFlag = false;
            this.jiaLFlag = false;
            this.youFlag = false;
            this.fullFlag = true; // 是否全屏，false为全屏
            this.personFlag = false;
            this.$message({
              type: 'success',
              message: '提交成功!',
            });
          } else {
            // alert('请将信息填写完整')
            // telValue
            // eslint-disable-next-line eqeqeq
            if (this.telValue == '') {
              this.telFlag = true;
            } else {
              this.telFlag = false;
            }
            // personVal
            // eslint-disable-next-line eqeqeq
            if (this.personVal == '') {
              this.personFlag = true;
            } else {
              this.personFlag = false;
            }
            // yTypeVal
            // eslint-disable-next-line eqeqeq
            if (this.yTypeVal == '') {
              this.yTypeFlag = true;
            } else {
              this.yTypeFlag = false;
            }
            // jiayVal
            // eslint-disable-next-line eqeqeq
            if (this.jiayVal == '') {
              this.jiayFlag = true;
            } else {
              this.jiayFlag = false;
            }
            // dateValue
            // eslint-disable-next-line eqeqeq
            if (this.dateValue == '') {
              this.dateFlag = true;
            } else {
              this.dateFlag = false;
            }
            // patvalue
            // eslint-disable-next-line eqeqeq
            if (this.patvalue == '') {
              this.patFlag = true;
            } else {
              this.patFlag = false;
            }
            // youVal
            // eslint-disable-next-line eqeqeq
            if (this.youVal == '') {
              this.youFlag = true;
            } else {
              this.youFlag = false;
            }
            // jiaLval
            // eslint-disable-next-line eqeqeq
            if (this.jiaLval == '') {
              this.jiaLFlag = true;
            } else {
              this.jiaLFlag = false;
            }
            this.$message({
              type: 'success',
              message: '请将信息填写完整',
            });
          }
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消提交',
          });
        });
    },
    jyMonFun() {
      // eslint-disable-next-line eqeqeq
      if (this.jiayVal == '') {
        this.jiayFlag = true;
      } else {
        this.jiayFlag = false;
      }
    },
    liangFun() {
      // eslint-disable-next-line eqeqeq
      if (this.jiaLVal == '') {
        this.jiaLFlag = true;
      } else {
        this.jiaLFlag = false;
      }
    },
    youFun() {
      // eslint-disable-next-line eqeqeq
      if (this.youVal == '') {
        this.youFlag = true;
      } else {
        this.youFlag = false;
      }
    },
    querySearch(queryString, cb) {
      API.getClTel({ data: queryString }).then((res) => {
        console.log(res, '======getClTelRes');
        this.restaurants = res.data;
      });
    },
    setTkVal(item) {
      console.log(item);
      this.tkFlag = false;
      this.ykId = item.id;
      this.telValue = item.clPhone;
      this.yeInput = item.ykYe;
      this.BMvalue = item.clBuMen;
      this.ykvalue = item.ykTel;
    },
    setVal1(val) {
      this.value1 = val;
    },
    telFun() {
      // eslint-disable-next-line eqeqeq
      if (this.telValue == '') {
        this.telFlag = true;
      } else {
        this.telFlag = false;
      }
    },
    dateFun() {
      // eslint-disable-next-line eqeqeq
      if (this.dateValue == '') {
        this.dateFlag = true;
      } else {
        this.dateFlag = false;
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },

    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
      this.size = +val;
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.page = val;
    },
    handleEdit(index, row) {
      console.log(index, row);
      // this.dialogVisible=true;
    },
    // 删除记录
    handleDelete(index, row) {
      console.log(index, row.id);
      this.$confirm('确定要删除选中的信息嘛?', '删除提醒', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          await API.delCarPai({ id: row.id }).then((res) => {
            console.log(res);
          });
          await API.getDate().then((res) => {
            this.tableData = res.data;
          });
          this.$message({
            type: 'success',
            message: '删除成功!',
          });
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除',
          });
        });
    },
    del(id) {
      console.log(id);
    },
  },
};
</script>

<style scoped>
.hangItem {
  position: absolute;
}
.hanggao {
  z-index: 999;
  background-color: white;
  border: 1px solid #ccc;
  display: flex;
  flex-flow: column;
  flex-wrap: wrap;
  position: relative;
  flex-direction: column;
  left: 10px;
  top: -170px;
  width: 120px;
}
.hanggao .active {
  border: 1px solid rgba(13, 179, 166);
  border-radius: 5px;
  background-color: rgba(13, 179, 166);
}

/* 弹框样式 */
/deep/.el-dialog__header {
  background: #0db3a6;
}
/deep/.el-dialog__headerbtn .el-dialog__close {
  color: #000;
}
/* .showAll_dialog{
  position: absolute;
  height: 100%;
} */
.showAll_dialog .footer {
  height: 60px;
  align-items: center;
  justify-content: flex-start;
  padding: 0px 20px;
  bottom: 0;
  position: absolute;
  right: 20px;
}
.showAll_dialog .footer button {
  color: #fff;
  background-color: #0db3a6;
  outline: none;
  border: none;
  width: 120px;
  height: 32px;
  border-radius: 3px;
  cursor: pointer;
}
.showAll_dialog .el-dialog__header {
  background: #0db3a6;
}
.showAll_dialog .el-dialog__title {
  color: aliceblue;
}
.showAll_dialog .el-dialog {
  margin: 0 auto !important;
  /* height: 100%; */
  overflow: hidden;
  position: relative;
  background: #fff;
  border-radius: 2px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  box-sizing: border-box;
  width: 50%;
  height: 90%;
}
.showAll_dialog .el-dialog .el-dialog__body {
  position: absolute;
  left: 0;
  top: 55px;
  bottom: 0;
  right: 0;
  padding: 0;
  z-index: 1;
  overflow: hidden;
}
.showAll_dialog .main {
  /* height: calc(100vh - 50px - 60px); */
  overflow: hidden;
}
.showAll_dialog .main .content {
  height: 100%;
  overflow: auto;
}
.showAll_dialog .main .content .demo-ruleForm {
  padding: 20px;
}
.showAll_dialog .main .content .demo-ruleForm .inp {
  width: 350px;
  height: 30px;
}
.showAll_dialog .main .content .demo-ruleForm .textarea {
  width: 730px;
  height: 130px;
  padding: 8px;
  resize: none;
  outline: #409eff;
  border: 1px solid #ccc;
  border-radius: 5px;
}

.ycDiv {
  display: none;
}
.xsDiv {
  padding: 10px 20px;
  font-size: 18px;
  font-weight: 100;
  position: absolute;
  box-shadow: 0px 0px 10px 0px #ccc;
  z-index: 1110;
  background-color: white;
  max-height: 200px;
  overflow-y: auto;
}
.fenyeDiv {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
}
.fenyeDiv i {
  font-size: 25px;
  padding: 4px 10px;
  margin-left: 10px;
}
.tableDiv {
  margin-left: 10px;
}
.topLeftDiv span {
  padding: 8px;
  font-size: 18px;
}
.topDiv {
  display: flex;
  justify-content: space-between;
  /* border-bottom: 1px solid rgb(175, 175, 175); */
}

.tooltipDiv {
  line-height: 65px;
  font-size: 20px;
}
.tooltipDiv .item {
  padding: 0px 8px;
}
.tooltipDiv2 {
  line-height: 65px;
  text-align: right;
  font-size: 20px;
}
.tooltipDiv2 .item {
  padding: 0px 8px;
}
.tjBtn {
  margin: 10px 0px;
}
/deep/.el-button--success {
  font-size: 18px;
  width: 120px;
  margin-left: 10px;
  border-color: rgba(13, 179, 166);
  background-color: rgba(13, 179, 166);
}
textarea {
  resize: none;
  font-size: 16px;
}
.wapP {
  color: red;
  font-size: 16px;
  margin-left: 5px;
}
.aaa {
  margin-right: 190px !important;
}
.tijiaoBox {
  padding: 0px 20px;
}
.hangDiv {
  display: flex;
  /* justify-content: space-between; */
}
.top {
  height: 65px;
  border-top: 1px solid #ccc;
  border-bottom: 1px solid #ccc;
  padding: 22px;
}
.top .el-dropdown-link {
  background: #eee;
  padding: 8px 12px;
  border-radius: 5px;
}
.el-select {
  width: 100%;
}
.Coldiv p {
  margin-bottom: 5px;
}
.Coldiv {
  width: 500px;
  font-size: 20px;
  font-weight: 900;
  margin: 12px 0;
  padding: 12px;
  width: auto;
}
.smDiv {
  width: 500px;
}

.el-date-editor.el-input,
.el-date-editor.el-input__inner {
  width: 100%;
}
.xinghao {
  color: red;
}
.ColdivBack {
  background-color: rgba(254, 246, 222);
}
.topsmDiv {
  width: 240px;
}
</style>
