<!-- Dom模板 -->
<template>
  <div class="clBox">
    <!-- Dom内容 -->
    <div class="topDiv">
      <div class="clDiv">
        <p class="clP">车牌号码</p>
        <el-input
          class="inline-input"
          v-model="telValue"
          placeholder="请输入内容"
          @input="querySearch1"
          @focus="tkFlag1 = true"
        ></el-input>
        <div v-if="tkFlag1" :class="tkFlag1 ? 'xsDiv' : 'ycDiv'">
          <div v-for="(item, index) in restaurants" :key="index">
            <p @click="setTkVal1(item)">{{ item.clPhone }}</p>
          </div>
        </div>
      </div>
      <div class="jyDiv">
        <p>加油日期</p>
        <el-date-picker
          @change="jyDateFun"
          format="yyyy-MM-dd hh:mm:ss"
          value-format="yyyy-MM-dd hh:mm:ss"
          v-model="jyDateVal"
          type="daterange"
          align="right"
          unlink-panels
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :picker-options="pickerOptions"
        ></el-date-picker>
      </div>
      <div class="ykTelDiv">
        <p class="ykP">油卡号码</p>
        <el-input
          class="inline-input tkInp"
          v-model="ykTelInp"
          placeholder="请输入内容"
          @input="querySearch"
          @focus="tkFlag = true"
        ></el-input>
        <div v-if="tkFlag" :class="tkFlag ? 'xsDiv' : 'ycDiv'">
          <div v-for="(item, index) in restaurants" :key="index">
            <p @click="setTkVal(item)">{{ item.ykTel }}</p>
          </div>
        </div>
      </div>
      <el-button type="success" class="tjBtn" @click="shaixuan">筛选</el-button>
      <el-button type="success" class="tjBtn" @click="chongzhi">重置</el-button>
    </div>
    <div class="mainDiv" v-if="shaiDate !== null">
      <p>车辆加油记录</p>
      <el-table
        height="650"
        :stripe="true"
        :header-cell-style="{
          background: 'rgba(234,234,234)',
          color: '#606266',
        }"
        :row-style="
          hangIndex == 2
            ? { height: '60px' }
            : hangIndex == 1
            ? { height: '80px' }
            : { height: '100px' }
        "
        :data="
          shaiDate !== ''
            ? shaiDate
            : tableData.slice((page - 1) * size, page * size)
        "
        border
        style="width: 100%"
      >
        <el-table-column
          align="center"
          prop="clPhone"
          label="车辆号码"
          width="180"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="jyData"
          label="加油日期"
          width="180"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="clBuMen"
          label="车辆所属部门"
          width="180"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="payType"
          label="付款方式"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="ykTel"
          label="油卡号码"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="yType"
          label="油品类型"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="yPay"
          label="油品单价(元/RMB)"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="jyMoney"
          label="加油金额"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="jyLiang"
          label="加油量(升/L)"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="jyPerson"
          label="经手人"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="jyBeizhu"
          label="备注"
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
      <div v-if="jyDateVal !== null">
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="page"
          :page-size="size"
          :page-sizes="[5, 10, 20]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="shaiDate !== '' ? shaiDate.length : tableData.length"
        ></el-pagination>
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
      telValue: '',
      ykTelVal: '', // 油卡号val
      ykTelInp: '', // 油卡号inp值

      cpTelInp: '', // 油卡充值input

      // 充值日期筛选条件
      dateInp: '',
      jyDateVal: '',
      pickerOptions: {
        shortcuts: [
          {
            text: '最近一周',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit('pick', [start, end]);
            },
          },
          {
            text: '最近一个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit('pick', [start, end]);
            },
          },
          {
            text: '最近三个月',
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit('pick', [start, end]);
            },
          },
        ],
      },
      // 表格数据
      tableData: [],
      page: 1, // 第几页
      size: 10, // 每页多少条
      shaiDate: '', // 筛选后的数据
      restaurants: [],
      tkFlag1: false,
      tkFlag: false,
      cpId: '',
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
    jyDateFun(val) {
      this.jyDateVal = val;
      console.log(this.jyDateVal);
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
      this.size = +val;
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.page = val;
    },

    querySearch1(queryString, cb) {
      API.getClTel({ data: queryString }).then((res) => {
        this.restaurants = res.data;
      });
    },
    setTkVal1(item) {
      this.tkFlag1 = false;
      this.cpId = item.id;
      this.telValue = item.clPhone;
    },
    querySearch(queryString, cb) {
      API.getYkTel({ data: queryString }).then((res) => {
        this.restaurants = res.data;
      });
    },

    setTkVal(item) {
      this.ykTelInp = item.ykTel;
      this.ykId = item.id;
      this.tkFlag = false;
    },
    // 筛选按钮
    shaixuan() {
      if (
        this.telValue !== '' &&
        this.ykTelInp !== '' &&
        this.jyDateVal !== '' &&
        this.jyDateVal !== null
      ) {
        const start = new Date(this.jyDateVal[0]).getTime();
        const end = new Date(this.jyDateVal[1]).getTime();
        // eslint-disable-next-line array-callback-return
        const brr = this.tableData.filter((item, index) => {
          const shaiData = new Date(item.jyData).getTime();
          if (
            // eslint-disable-next-line eqeqeq
            item.clPhone == this.telValue &&
            // eslint-disable-next-line eqeqeq
            item.ykTel == this.ykTelInp &&
            start < shaiData &&
            shaiData < end
          ) {
            return item;
          }
        });
        this.shaiDate = brr;
      }

      if (
        (this.telValue !== '' &&
          this.ykTelInp !== '' &&
          // eslint-disable-next-line eqeqeq
          this.jyDateVal == '') ||
        this.jyDateVal == null
      ) {
        // eslint-disable-next-line array-callback-return
        const brr = this.tableData.filter((item, index) => {
          // eslint-disable-next-line eqeqeq
          if (item.clPhone == this.telValue && item.ykTel == this.ykTelInp) {
            return item;
          }
        });
        this.shaiDate = brr;
      }

      if (
        // eslint-disable-next-line eqeqeq
        (this.telValue !== '' && this.ykTelInp == '' && this.jyDateVal == '') ||
        this.jyDateVal == null
      ) {
        // eslint-disable-next-line array-callback-return
        const brr = this.tableData.filter((item, index) => {
          // eslint-disable-next-line eqeqeq
          if (item.clPhone == this.telValue) {
            return item;
          }
        });
        this.shaiDate = brr;
      }

      if (
        // eslint-disable-next-line eqeqeq
        (this.telValue == '' && this.ykTelInp == '' && this.jyDateVal == '') ||
        this.jyDateVal == null
      ) {
        // API.getDate().then((res) => {
        //   this.tableData = res.data
        //   this.shaiDate = this.tableData
        // })
      }
      if (
        // eslint-disable-next-line eqeqeq
        (this.telValue == '' && this.ykTelInp !== '' && this.jyDateVal == '') ||
        this.jyDateVal == null
      ) {
        // eslint-disable-next-line array-callback-return
        const brr = this.tableData.filter((item, index) => {
          // eslint-disable-next-line eqeqeq
          if (item.ykTel == this.ykTelInp) {
            return item;
          }
        });
        this.shaiDate = brr;
      }

      if (
        // eslint-disable-next-line eqeqeq
        this.telValue == '' &&
        // eslint-disable-next-line eqeqeq
        this.ykTelInp == '' &&
        this.jyDateVal !== '' &&
        this.jyDateVal !== null
      ) {
        const start = new Date(this.jyDateVal[0]).getTime();
        const end = new Date(this.jyDateVal[1]).getTime();
        // eslint-disable-next-line array-callback-return
        const brr = this.tableData.filter((item, index) => {
          const shaiData = new Date(item.jyData).getTime();
          if (start < shaiData && shaiData < end) {
            return item;
          }
        });
        this.shaiDate = brr;
      }
    },
    // 重置按钮
    chongzhi() {
      this.shaiDate = '';
      this.telValue = '';
      this.ykTelInp = '';
      this.jyDateVal = '';
      API.getDate().then((res) => {
        this.tableData = res.data;
      });
    },
  },
};
</script>

<style scoped>
/* @import url(''); 引入css类 */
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
.tkInp {
  width: 100%;
}
.sel {
  /* position:absolute; */
  clip: rect(2px 90px 30px 2px);
  width: 90px;
  height: 28px;
  line-height: 28px;
  font-size: 15px;
  font-weight: bold;
  margin-left: 10px;
}
.clBox {
  background-color: rgba(244, 246, 249);
  width: 100%;
  height: 100%;
}
.topDiv {
  display: flex;
}
/deep/.el-button--success {
  height: 110px;
  margin-top: 10px;
  font-size: 18px;
  width: 120px;
  margin-left: 10px;
  border-color: rgba(13, 179, 166);
  background-color: rgba(13, 179, 166);
}
.clDiv {
  width: 360px;
  background-color: white;
  margin: 10px;
  padding: 10px;
}
.clDiv > p {
  height: 50px;
}
.jyDiv > p {
  height: 40px;
}
.jyDiv {
  width: 420px;
  background-color: white;
  margin: 10px 0px 10px;
  padding: 20px 10px 10px;
}
.ykTelDiv > p {
  height: 40px;
}
.ykTelDiv {
  width: 420px;
  background-color: white;
  margin: 10px 0px 10px 10px;
  padding: 20px 10px 10px;
}
.mainDiv {
  background-color: white;
  margin: 10px;
  padding: 10px;
}
.mainDiv > p {
  font-weight: 900;
  padding: 10px;
}
</style>
