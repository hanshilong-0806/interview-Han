<!-- Dom模板 -->
<template>
  <div>
    <div class="top">
      <el-dropdown class="pull-down" trigger="click">
        <span class="el-dropdown-link">
          <i class="el-icon-s-order"></i>
          {{ value1 }}
          <i class="el-icon-arrow-down el-icon--right"></i>
        </span>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item
            icon="el-icon-s-order"
            v-for="item in options1"
            :key="item.value"
            @click.native="setVal1(item.value)"
          >
            {{ item.value }}
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
    <!-- Dom内容 -->
    <div class="tjBox" v-if="value1 == '直接提交数据'">
      <div :class="telFlag ? 'Coldiv ColdivBack' : 'Coldiv '">
        <div class="smDiv">
          <p>
            <span class="xinghao">*</span>
            油卡号码
          </p>
          <el-input
            class="inline-input"
            v-model="telValue"
            placeholder="请输入内容"
            @input="querySearch"
            @focus="tkFlag = true"
          ></el-input>
          <div v-if="tkFlag" :class="tkFlag ? 'xsDiv' : 'ycDiv'">
            <div v-for="(item, index) in restaurants" :key="index">
              <p @click="setTkVal(item)">{{ item.ykTel }}</p>
            </div>
          </div>

          <p class="wapP" v-if="telFlag">此项为必选项</p>
        </div>
      </div>
      <div :class="dateFlag ? 'Coldiv ColdivBack' : 'Coldiv '">
        <div class="smDiv">
          <p>充值日期</p>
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
      <div class="Coldiv">
        <div class="smDiv">
          <p>当前余额</p>
          <el-input
            v-model="YEinput"
            :disabled="YEinput ? true : false"
            placeholder="暂无内容"
          ></el-input>
        </div>
      </div>
      <div :class="czFlag ? 'Coldiv ColdivBack' : 'Coldiv '">
        <div class="smDiv">
          <p>充值金额</p>
          <el-input v-model="czValue" placeholder="" @blur="czFun"></el-input>
          <p class="wapP" v-if="czFlag">此项为必填项</p>
        </div>
      </div>
      <div class="beizhuDiv">
        <p>备注</p>
        <textarea
          name=""
          id=""
          cols="75"
          rows="10"
          v-model="textdata"
        ></textarea>
      </div>
      <div>
        <el-button type="success" class="tjBtn" @click="ykTjFun">
          提交
        </el-button>
      </div>
    </div>
    <div v-if="value1 == '查看全部数据'">
      <div class="tooltipDiv">
        <el-tooltip
          class="item"
          effect="dark"
          content="刷新"
          placement="bottom"
        >
          <i class="el-icon-refresh" @click="Cancel"></i>
        </el-tooltip>
        <!-- <el-tooltip v-if="fullFlag == true" class="item" effect="dark" content="全屏" placement="bottom"><i @click="fullFlag = false" class="el-icon-full-screen"></i> </el-tooltip>
        <el-tooltip v-if="fullFlag == false" class="item" effect="dark" content="缩小" placement="bottom"><i @click="fullFlag = true" class="el-icon-aim"></i> </el-tooltip> -->
      </div>
      <div class="tableDiv">
        <el-table
          :header-cell-style="{ background: '#eef1f6', color: '#606266' }"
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
            prop="ykTel"
            label="油卡号码"
            sortable
            width="280"
          ></el-table-column>
          <el-table-column
            align="center"
            label="充值日期"
            sortable
            prop="ykCzData"
            width="280"
          ></el-table-column>
          <el-table-column
            align="center"
            prop="ykYe"
            label="充前余额"
            width="200"
          ></el-table-column>
          <el-table-column
            align="center"
            prop="ykCz"
            label="充值金额"
            width="190"
          ></el-table-column>
          <el-table-column
            align="center"
            prop="ykPerson"
            label="提交人"
            width="190"
          ></el-table-column>
          <el-table-column
            align="center"
            prop="ykCzData"
            label="提交时间"
            sortable
            width="280"
          ></el-table-column>
          <el-table-column
            align="center"
            prop="ykCzData"
            label="更新时间"
            sortable
            width="280"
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
          <!-- <Pageing :total="tableData.length" :pageSize="4" :currentPage4="1" /> -->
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
</template>

<script>
// import a from './a'; // 引入组件
import * as API from '../../../../api/zb-api/index.js';
export default {
  name: '',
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
      page: 1, // 第几页
      size: 10, // 每页多少条
      nweDate: [],
      tkFlag: false,
      telFlag: false,
      dateFlag: false,
      czFlag: false,
      YEinput: '', // 余额value
      dateValue: '', // 充值日期value
      telValue: '', // 号码value
      czValue: '', // 充值金额value
      textdata: '', // 备注
      tableData: [],
      multipleSelection: [],
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now();
        },
        shortcuts: [
          {
            text: '今天',
            onClick(picker) {
              picker.$emit('pick', new Date());
            },
          },
          {
            text: '昨天',
            onClick(picker) {
              const date = new Date();
              date.setTime(date.getTime() - 3600 * 1000 * 24);
              picker.$emit('pick', date);
            },
          },
          {
            text: '一周前',
            onClick(picker) {
              const date = new Date();
              date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', date);
            },
          },
        ],
      },
      value1: '直接提交数据',
      options1: [
        {
          value: '直接提交数据',
          label: '直接提交数据',
        },
        {
          value: '查看全部数据',
          label: '查看全部数据',
        },
      ],
      options: [
        {
          value: '选项1',
          label: '黄金糕',
        },
        {
          value: '选项2',
          label: '双皮奶',
        },
        {
          value: '选项3',
          label: '蚵仔煎',
        },
        {
          value: '选项4',
          label: '龙须面',
        },
        {
          value: '选项5',
          label: '北京烤鸭',
        },
      ],

      fullFlag: true, // 是否全屏，false为全屏

      restaurants: '',
      telValue: '',
      ykId: '',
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
    // 设置行高间距
    setHang() {
      this.hangFlag = !this.hangFlag;
      console.log(this.hangFlag);
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
      this.size = +val;
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.page = val;
    },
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
    setTkVal(item) {
      this.telValue = item.ykTel;
      this.tkFlag = false;
      this.YEinput = item.ykYe;
      this.ykId = item.id;
    },
    handleSelect(item) {
      console.log(item);
    },
    querySearch(queryString, cb) {
      API.getYkTel({ data: queryString }).then((res) => {
        this.restaurants = res.data;
      });
    },

    // 提交按钮
    async ykTjFun() {
      this.$confirm('确定要提交此信息嘛?', '提交信息', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(async () => {
          if (
            this.telValue !== '' &&
            this.dateValue !== '' &&
            this.YEinput !== '' &&
            this.czValue !== '' &&
            this.textdata !== ''
          ) {
            const obj = {
              id: this.ykId,
              ykTel: this.telValue,
              ykCzData: this.dateValue,
              ykYe: this.YEinput,
              ykCz: this.czValue,
              ykBeizhu: this.textdata,
            };
            await API.ykCz({ obj }).then((res) => {
              console.log(res);
            });
            this.telValue = '';
            this.dateValue = '';
            this.YEinput = '';
            this.czValue = '';
            this.textdata = '';
            await API.getDate().then((res) => {
              this.tableData = res.data;
            });
            this.$message({
              type: 'success',
              message: '提交成功!',
            });
          } else {
            this.$message({
              type: 'info',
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
    setVal1(val) {
      this.value1 = val;
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    czFun() {
      if (this.czValue == '') {
        this.czFlag = true;
      } else {
        this.czFlag = false;
      }
    },
    dateFun() {
      if (this.dateValue == '') {
        this.dateFlag = true;
      } else {
        this.dateFlag = false;
      }
    },
    telFun() {
      if (this.telValue == '') {
        this.telFlag = true;
      } else {
        this.telFlag = false;
      }
    },
  },
};
</script>

<style scoped>
/* .tableDiv {
  width: 100vw;
} */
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
.el-date-editor.el-input,
.el-date-editor.el-input__inner {
  width: 100%;
}
.el-select {
  width: 100%;
}
.smDiv {
  width: 400px;
}
.el-date-picker {
  width: 100%;
}
.tooltipDiv {
  height: 50px;
  line-height: 50px;
  text-align: right;
  font-size: 20px;
}
.tooltipDiv .item {
  padding: 0px 8px;
}
/deep/.el-button--success {
  font-size: 18px;
  width: 140px;
  margin-left: 10px;
  border-color: rgba(13, 179, 166);
  background-color: rgba(13, 179, 166);
}
.beizhuDiv {
  padding: 0px 12px 12px;
}
.beizhuDiv p {
  font-size: 20px;
  font-weight: 900;
}
.xinghao {
  color: red;
}
.tjBox {
  padding: 0px 20px 20px 20px;
}
.wapP {
  color: red;
  font-size: 16px;
  margin-left: 5px;
}
.Coldiv p {
  margin-bottom: 5px;
}
.Coldiv {
  width: 400px;
  font-size: 20px;
  font-weight: 900;
  margin: 18px 0;
  padding: 12px;
  width: auto;
}
.ColdivBack {
  background-color: rgba(254, 246, 222);
}
textarea {
  resize: none;
  font-size: 18px;
}
.inputTop .el-input--suffix .el-input__inner {
  background-color: rgb(230, 230, 230);
}
.inputTop {
  width: 200px !important;
}
.topsmDiv {
  width: 240px;
}
.topDiv {
  border-bottom: 1px solid rgb(175, 175, 175);
  padding: 10px;
}
</style>
