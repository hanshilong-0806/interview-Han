<!-- Dom模板 -->
<template>
  <!-- 油卡充值记录 -->
  <div class="ykBox">
    <!-- Dom内容 -->
    <div class="topDiv">
      <div class="ykDiv">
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
      <div class="czDiv">
        <p>充值日期</p>
        <el-date-picker
          @change="czDateFun"
          format="yyyy-MM-dd"
          value-format="yyyy-MM-dd"
          v-model="czDateVal"
          type="daterange"
          align="right"
          unlink-panels
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :picker-options="pickerOptions"
        ></el-date-picker>
      </div>
      <el-button type="success" class="tjBtn" @click="shaiFun">筛选</el-button>
      <el-button type="success" class="tjBtn" @click="chongzhi">重置</el-button>
    </div>
    <div class="mainDiv">
      <p>油卡充值记录</p>
      <el-table
        :stripe="true"
        height="650"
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
        style="width: 100%; height: 600px"
      >
        <el-table-column
          align="center"
          prop="ykTel"
          label="油卡号码"
          width="280"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="ykCzData"
          label="充值日期"
          width="280"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="ykCz"
          label="当前余额"
          width="240"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="ykCz"
          width="240"
          label="充值金额"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="jyPerson"
          label="经手人"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="jyPerson"
          label="提交人"
        ></el-table-column>
        <el-table-column
          align="center"
          prop="ykBeizhu"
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
      <div>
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
      // 油卡号码筛选条件
      ykTelOpt: [
        {
          value: '等于',
        },
        {
          value: '不等于',
        },
        {
          value: '包含',
        },
        {
          value: '不包含',
        },
      ],
      ykTelVal: '包含',
      ykTelInp: '', // 油卡充值input

      // 充值日期筛选条件
      dateInp: '',
      czDateVal: '',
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
      ykId: '',
      tkFlag: false,
      restaurants: [],
      page: 1, // 第几页
      size: 10, // 每页多少条
      shaiDate: '', // 筛选后的数据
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
    czDateFun(val) {
      this.czDateVal = val;
      console.log(this.czDateVal);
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
    shaiFun() {
      if (
        (this.ykTelInp !== '' && this.czDateVal !== '') ||
        this.czDateVal !== null
      ) {
        const start = new Date(this.czDateVal[0]).getTime();
        const end = new Date(this.czDateVal[1]).getTime();
        const brr = this.tableData.filter((item, index) => {
          const shaiData = new Date(item.ykCzData).getTime();
          if (this.ykTelInp === '') {
            return start < shaiData && shaiData < end;
          } else if (this.ykTelInp !== '') {
            return (
              item.ykTel == this.ykTelInp && start < shaiData && shaiData < end
            );
          }
        });
        console.log('11111111111---');
        this.shaiDate = brr;
      } else if (
        (this.ykTelInp == '' && this.czDateVal !== '') ||
        this.czDateVal !== null
      ) {
        console.log('2222222-----');
        const start = new Date(this.czDateVal[0]).getTime();
        const end = new Date(this.czDateVal[1]).getTime();
        const brr = this.tableData.filter((item, index) => {
          const shaiData = new Date(item.ykCzData).getTime();
          if (start < shaiData && shaiData < end) {
            return item;
          }
        });
        this.shaiDate = brr;
      } else if (
        this.ykTelInp == '' &&
        this.czDateVal == '' &&
        this.czDateVal == null
      ) {
        // this.chongzhi()
        console.log('33333333333-');
      }
      if (
        (this.ykTelInp !== '' && this.czDateVal == '') ||
        this.czDateVal == null
      ) {
        console.log('4444444444444444-');
        const arr = this.tableData.filter((item, index) => {
          if (item.ykTel == this.ykTelInp) {
            return item;
          }
        });
        this.shaiDate = arr;
      }

      // console.log(arr,'210-------------arr');
    },
    // 重置按钮
    chongzhi() {
      this.shaiDate = '';
      this.ykTelInp = '';
      this.czDateVal = '';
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
.ykBox {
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
.ykDiv {
  width: 360px;
  background-color: white;
  margin: 10px;
  padding: 10px;
}
.ykDiv > p {
  height: 50px;
}
.czDiv > p {
  height: 40px;
}
.czDiv {
  width: 420px;
  background-color: white;
  margin: 10px 0px 10px;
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
