<template>
  <!-- 车辆信息 -->
  <div class="car_box">
    <div>
      <!-- 下拉菜单 -->
      <div class="top">
        <el-dropdown class="pull-down" trigger="click">
          <span class="el-dropdown-link">
            <i class="el-icon-s-order"></i>
            {{ tab }}
            <i class="el-icon-arrow-down el-icon--right"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item icon="el-icon-s-order" @click.native="tab1">
              查看全部数据
            </el-dropdown-item>
            <el-dropdown-item icon="el-icon-s-order" @click.native="tab2">
              管理员
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>

      <!-- 表格 -->
      <div class="main">
        <!-- 操作行 -->
        <div :class="tab === '查看全部数据' ? 'operateDiv' : 'operateDiv2'">
          <!-- 左边 -->
          <div class="left" v-if="tab === '管理员'">
            <div class="add" @click="addAlert()">
              <i class="el-icon-plus"></i>
              <button>添加</button>
            </div>
            <div class="del" @click="delAll(multipleSelection)">
              <i class="el-icon-delete"></i>
              <span>删除</span>
            </div>
          </div>

          <!-- 右边操作功能 -->
          <div class="right">
            <!-- 筛选 -->
            <el-tooltip
              class="item"
              effect="dark"
              content="筛选条件"
              placement="bottom"
            >
              <i class="el-icon-search icon"></i>
            </el-tooltip>
            <!-- 排序 -->
            <el-tooltip
              class="item"
              effect="dark"
              content="排序"
              placement="bottom"
            >
              <i class="el-icon-s-fold icon"></i>
            </el-tooltip>
            <!-- 显示字段 -->
            <el-tooltip
              class="item"
              effect="dark"
              content="显示字段"
              placement="bottom"
            >
              <i class="el-icon-set-up icon"></i>
            </el-tooltip>
            <!-- 刷新 -->
            <el-tooltip
              class="item"
              effect="dark"
              content="刷新"
              placement="bottom"
            >
              <i @click="refresh()" class="el-icon-refresh icon"></i>
            </el-tooltip>
            <!-- 全屏 -->
            <el-tooltip
              class="item"
              effect="dark"
              content="全屏"
              placement="bottom"
            >
              <i class="el-icon-full-screen icon"></i>
            </el-tooltip>
          </div>
        </div>

        <!-- 表格 -->
        <template>
          <el-table
            ref="multipleTable"
            :data="carData.slice((currentPage - 1) * num, num * currentPage)"
            tooltip-effect="dark"
            style="width: 100%"
            class="table"
            @selection-change="handleSelectionChange"
            :border="true"
            height="calc(100vh - 50px - 65px - 60px - 60px)"
            :stripe="true"
          >
            <el-table-column
              type="selection"
              width="55"
              align="center"
            ></el-table-column>
            <el-table-column label="车牌号码" align="center" min-width="130px">
              <template slot-scope="scope">{{ scope.row.carNum }}</template>
            </el-table-column>
            <el-table-column
              prop="carBrand"
              label="车辆品牌"
              align="center"
              min-width="130px"
            ></el-table-column>
            <el-table-column
              prop="carModel"
              label="车辆型号"
              align="center"
              min-width="250px"
              v-if="tab === '查看全部数据'"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="carType"
              label="车辆类型"
              align="center"
              min-width="110px"
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="driver"
              label="驾驶员"
              align="center"
              min-width="110px"
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="department"
              label="所属部门"
              align="center"
              min-width="190px"
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="purchaseTime"
              label="购置日期"
              align="center"
              min-width="180px"
              sortable
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="price"
              label="购买价格（元）"
              align="center"
              min-width="150px"
              sortable
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="leaveFactoryTime"
              label="出厂日期"
              align="center"
              min-width="180px"
              sortable
              show-overflow-tooltip
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="carframeNum"
              label="车架号"
              align="center"
              min-width="180px"
              sortable
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="engineNum"
              label="发动机号"
              align="center"
              min-width="150px"
              sortable
            ></el-table-column>
            <el-table-column
              prop="load"
              label="载重（吨）"
              align="center"
              min-width="130px"
              sortable
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="seatNum"
              label="座位数（座）"
              align="center"
              min-width="130px"
              sortable
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="oilConsumption"
              label="百公里耗油量（升）"
              align="center"
              min-width="180px"
              sortable
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="gasDisplacement"
              label="排气量（升）"
              align="center"
              min-width="130px"
              sortable
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="initialMileage"
              label="初始里程（公里）"
              align="center"
              min-width="180px"
              sortable
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="thisMileage"
              label="当前里程（公里）"
              align="center"
              min-width="180px"
              sortable
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="thisType"
              label="当前状态"
              align="center"
              min-width="130px"
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="remark"
              label="备注"
              align="center"
              min-width="130px"
              show-overflow-tooltip
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="oilType"
              label="油品类型"
              align="center"
              min-width="130px"
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="oilCardNum"
              label="油卡号码"
              align="center"
              min-width="180px"
              sortable
              show-overflow-tooltip
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="maintainMileage"
              label="保养里程（公里）"
              align="center"
              min-width="180px"
              sortable
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="maintainInterval"
              label="保养间隔（月）"
              align="center"
              min-width="150px"
              sortable
              show-overflow-tooltip
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="lastMaintainTime"
              label="上次保养时间"
              align="center"
              min-width="180px"
              sortable
              show-overflow-tooltip
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="isScrap"
              label="是否报废"
              align="center"
              min-width="110px"
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="scrapTime"
              label="报废日期"
              align="center"
              min-width="180px"
              sortable
              show-overflow-tooltip
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <el-table-column
              prop="scrapCause"
              label="报废原因"
              align="center"
              min-width="130px"
              show-overflow-tooltip
              v-if="tab === '查看全部数据'"
            ></el-table-column>
            <!-- <el-table-column
              label="车辆照片"
              align="center"
              min-width="200px"
              v-if="tab==='查看全部数据'"
            >
            <template slot-scope="scope">
              <img :src='scope.row.carImg'  alt="">
            </template>
            </el-table-column> -->
            <el-table-column
              prop="carImg"
              label="车辆照片"
              align="center"
              min-width="200px"
              v-if="tab === '查看全部数据'"
            >
              <template v-slot="scope">
                <el-image
                  style="width: 100px"
                  :src="scope.row.carImg"
                  alt=""
                  :preview-src-list="[scope.row.carImg]"
                ></el-image>
              </template>
            </el-table-column>

            <el-table-column
              prop="submitPerson"
              label="提交人"
              align="center"
              min-width="120px"
            ></el-table-column>
            <el-table-column
              prop="submitTime"
              label="提交时间"
              align="center"
              min-width="180px"
              sortable
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="updateTime"
              label="更新时间"
              align="center"
              min-width="180px"
              sortable
              show-overflow-tooltip
            ></el-table-column>
          </el-table>
        </template>
      </div>
      <!-- 分页 -->
      <div class="footer">
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[3, 5, 8]"
          :page-size="num"
          layout="total, sizes, prev, pager, next, jumper"
          :total="carData.length"
        ></el-pagination>
      </div>

      <!-- 添加弹窗 -->
      <el-dialog
        title="添加车辆信息"
        :visible.sync="dialogVisible"
        width="700"
        :before-close="handleClose"
        class="showAll_dialog"
        top="5vh"
      >
        <div class="submitDiv">
          <!-- 添加信息 -->
          <div class="main">
            <div class="content">
              <el-form
                :model="ruleForm"
                :rules="rules"
                ref="ruleForm"
                label-width="100px"
                class="demo-ruleForm"
                :label-position="labelPosition"
              >
                <!-- !! ----- 基本信息 ----- !! -->
                <div class="tit">基本信息</div>

                <!-- 车牌号码 -->
                <el-form-item label="车牌号码" prop="carNum">
                  <el-input
                    class="inp"
                    v-model="ruleForm.carNum"
                    placeholder="请输入车牌号码"
                  ></el-input>
                </el-form-item>
                <!-- 车辆品牌 -->
                <el-form-item label="车辆品牌" prop="carBrand">
                  <el-input
                    class="inp"
                    v-model="ruleForm.carBrand"
                    placeholder="请输入车辆品牌"
                  ></el-input>
                </el-form-item>
                <!-- 车辆型号 -->
                <el-form-item label="车辆型号" prop="carModel">
                  <el-input
                    class="inp"
                    v-model="ruleForm.carModel"
                    placeholder="请输入车辆型号"
                  ></el-input>
                </el-form-item>
                <!-- 车辆类型 -->
                <el-form-item label="车辆类型" prop="carType">
                  <el-select
                    class="inp"
                    v-model="ruleForm.carType"
                    placeholder="请选择车辆类型"
                  >
                    <el-option label="轿车" value="轿车"></el-option>
                    <el-option label="商务车" value="商务车"></el-option>
                    <el-option label="客车" value="客车"></el-option>
                    <el-option label="货车" value="货车"></el-option>
                  </el-select>
                </el-form-item>
                <!-- 驾驶员 -->
                <el-form-item label="驾驶员" prop="driver">
                  <el-input
                    class="inp"
                    v-model="ruleForm.driver"
                    placeholder="请输入驾驶员名称"
                  ></el-input>
                </el-form-item>
                <!-- 所属部门 -->
                <el-form-item label="所属部门" prop="department">
                  <el-input
                    class="inp"
                    v-model="ruleForm.department"
                    placeholder="请输入所属部门名称"
                  ></el-input>
                </el-form-item>
                <!-- 购置日期 -->
                <el-form-item label="购置日期" prop="purchaseTime">
                  <el-date-picker
                    v-model="ruleForm.purchaseTime"
                    type="date"
                    placeholder="请输入购置日期"
                    class="inp"
                  ></el-date-picker>
                </el-form-item>
                <!-- 购买价格（元） -->
                <el-form-item label="购买价格（元）" prop="price">
                  <!-- <el-input-number
                  class="inp"
                  v-model="ruleForm.price"
                  :min="0"
                  :controls="false"
                /> -->
                  <el-input
                    v-model="ruleForm.price"
                    placeholder="请输入购买价格"
                    class="inp"
                    onkeyup="value=value.replace(/[^1-9]{0,1}(\d*(?:\.\d{0,2})?).*$/g, '$1')"
                  ></el-input>
                </el-form-item>
                <!-- 出厂日期 -->
                <el-form-item label="出厂日期" prop="leaveFactoryTime">
                  <el-date-picker
                    v-model="ruleForm.leaveFactoryTime"
                    type="date"
                    placeholder="请输入出厂日期"
                    class="inp"
                  ></el-date-picker>
                </el-form-item>
                <!-- 车架号 -->
                <el-form-item label="车架号" prop="carframeNum">
                  <el-input
                    class="inp"
                    v-model="ruleForm.carframeNum"
                    placeholder="请输入车架号"
                  ></el-input>
                </el-form-item>
                <!-- 发动机号 -->
                <el-form-item label="发动机号" prop="engineNum">
                  <el-input
                    class="inp"
                    v-model="ruleForm.engineNum"
                    placeholder="请输入发动机号"
                  ></el-input>
                </el-form-item>
                <!-- 载重（吨） -->
                <el-form-item label="载重（吨）" prop="load">
                  <el-input
                    v-model="ruleForm.load"
                    placeholder="请输入载重"
                    class="inp"
                    onkeyup="value=value.replace(/[^1-9]{0,1}(\d*(?:\.\d{0,2})?).*$/g, '$1')"
                  ></el-input>
                </el-form-item>
                <!-- 座位数（座） -->
                <el-form-item label="座位数（座）" prop="seatNum">
                  <el-input
                    v-model="ruleForm.seatNum"
                    placeholder="请输入座位数"
                    class="inp"
                    onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')"
                  ></el-input>
                </el-form-item>
                <!-- 百公里耗油量（升） -->
                <el-form-item label="百公里耗油量（升）" prop="oilConsumption">
                  <el-input
                    v-model="ruleForm.oilConsumption"
                    placeholder="请输入百公里耗油量"
                    class="inp"
                    onkeyup="value=value.replace(/[^1-9]{0,1}(\d*(?:\.\d{0,2})?).*$/g, '$1')"
                  ></el-input>
                </el-form-item>
                <!-- 排气量（升） -->
                <el-form-item label="排气量（升）" prop="gasDisplacement">
                  <el-input
                    v-model="ruleForm.gasDisplacement"
                    placeholder="请输入排气量"
                    class="inp"
                    onkeyup="value=value.replace(/[^1-9]{0,1}(\d*(?:\.\d{0,2})?).*$/g, '$1')"
                  ></el-input>
                </el-form-item>
                <!-- 初始里程（公里） -->
                <el-form-item label="初始里程（公里）" prop="initialMileage">
                  <el-input
                    v-model="ruleForm.initialMileage"
                    placeholder="请输入初始里程"
                    class="inp"
                    onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')"
                  ></el-input>
                </el-form-item>
                <!-- 当前里程（公里） -->
                <el-form-item label="当前里程（公里）" prop="thisMileage">
                  <el-input
                    v-model="ruleForm.thisMileage"
                    placeholder="请输入当前里程"
                    class="inp"
                    onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')"
                  ></el-input>
                </el-form-item>
                <!-- 当前状态 -->
                <el-form-item label="当前状态" prop="thisType">
                  <el-select
                    class="inp"
                    v-model="ruleForm.thisType"
                    placeholder="请选择当前状态"
                  >
                    <el-option label="可用" value="可用"></el-option>
                    <el-option label="出车" value="出车"></el-option>
                    <el-option label="维修" value="维修"></el-option>
                    <el-option label="其他" value="其他"></el-option>
                  </el-select>
                </el-form-item>
                <!-- 备注 -->
                <el-form-item label="备注" prop="remark">
                  <textarea
                    class="textarea"
                    v-model="ruleForm.remark"
                    placeholder="请填写备注"
                  ></textarea>
                </el-form-item>

                <!-- !! ----- 加油信息 ----- !! -->
                <div class="tit">加油信息</div>

                <!-- 油品类型 -->
                <el-form-item label="油品类型" prop="oilType">
                  <el-select
                    class="inp"
                    v-model="ruleForm.oilType"
                    placeholder="请选择油品类型"
                  >
                    <el-option label="89#汽油" value="89#汽油"></el-option>
                    <el-option label="92#汽油" value="92#汽油"></el-option>
                    <el-option label="95#汽油" value="95#汽油"></el-option>
                    <el-option label="98#汽油" value="98#汽油"></el-option>
                    <el-option label="0#柴油" value="0#柴油"></el-option>
                  </el-select>
                </el-form-item>
                <!-- 油卡号码 -->
                <el-form-item label="油卡号码" prop="oilCardNum">
                  <el-input
                    v-model="ruleForm.oilCardNum"
                    placeholder="请输入油卡号码"
                    class="inp"
                    onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')"
                  ></el-input>
                </el-form-item>

                <!-- !! ----- 保养信息 ----- !! -->
                <div class="tit">保养信息</div>

                <!-- 保养里程（公里） -->
                <el-form-item label="保养里程（公里）" prop="maintainMileage">
                  <el-input
                    v-model="ruleForm.maintainMileage"
                    placeholder="请输入保养里程"
                    class="inp"
                    onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')"
                  ></el-input>
                </el-form-item>
                <!-- 保养间隔（月） -->
                <el-form-item label="保养间隔（月）" prop="maintainInterval">
                  <el-input
                    v-model="ruleForm.maintainInterval"
                    placeholder="请输入保养间隔"
                    class="inp"
                    onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')"
                  ></el-input>
                </el-form-item>
                <!-- 上次保养时间 -->
                <el-form-item label="上次保养时间" prop="qualificationDate">
                  <el-date-picker
                    v-model="ruleForm.qualificationDate"
                    type="date"
                    placeholder="请输入上次保养时间"
                    class="inp"
                  ></el-date-picker>
                </el-form-item>

                <!-- !! ----- 报废信息 ----- !! -->
                <div class="tit">报废信息</div>
                <!-- 是否报废 -->
                <el-form-item label="是否报废" prop="isScrap">
                  <el-radio-group v-model="ruleForm.isScrap">
                    <el-radio label="是"></el-radio>
                    <el-radio label="否"></el-radio>
                  </el-radio-group>
                </el-form-item>

                <!-- !! ----- 附件信息 ----- !! -->
                <div class="tit">附件信息</div>

                <!-- 车辆照片 -->
                <el-form-item label="车辆照片" prop="qualificationPeriod">
                <el-upload
                  class="upload-demo"
                  action="https://jsonplaceholder.typicode.com/posts/"
                  :before-upload="uploadChangeImg1"
                >
                <div class="uploading" >
                    <div class="img">
                      <i class="el-icon-picture imgIcon"></i>
                      <span>请选择图片,单张20MB以内</span>
                  </div>
                  <div class="QRcode">
                      <i class="el-icon-s-grid"></i>
                  </div>
                </div>
                </el-upload>
                <img :src="uploadImg1" alt="" v-if="uploadImg1" class="uploadImg">
              </el-form-item>
              </el-form>
            </div>
          </div>
          <!-- 提交 -->
          <div class="footer" @click="submit(ruleForm)">
            <button class="submit">提交</button>
          </div>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { getCarData , cardDelAll , addCarData } from '../../../../api/jun-api'
export default {
  //import引入的组件需要注入到对象中才能使用
  components: {},
  data() {
    
    //这里存放数据
    return {
      // blob: {}, // 后台返回blob转base64
      // 车辆信息
      carData:[],

      // 切换 管理员 查看全部数据
      tab:'管理员',
      currentPage: 1, // 当前页码
      num: 3, // 每页条数
      
      multipleSelection: [],//表格批量删除

      // 添加弹窗 开关
      dialogVisible: false,
      // 添加弹框数据
      labelPosition:'top', //表单的对齐方式
      ruleForm: {
            carNum: '', // 车牌号码
            carBrand: '',// 车辆品牌
            carModel: '',// 车辆型号
            carType: '',//车辆类型
            driver: '',//驾驶员
            department:'',//所属部门
            purchaseTime: '',//购置日期
            price:'',//购买价格（元）
            leaveFactoryTime:'',//出厂日期
            carframeNum:'',//车架号
            engineNum:'',//发动机号
            load:'',//载重（吨）
            seatNum:'',//座位数（座）
            oilConsumption:'',//百公里耗油量（升）
            gasDisplacement:'',//排气量（升）
            initialMileage:'',//初始里程（公里）
            thisMileage: '', // 当前里程（公里）
            thisType: '',// 当前状态
            remark: '',// 备注
            oilType: '',//油品类型
            oilCardNum: '',//油卡号码
            maintainMileage:'',//保养里程（公里）
            maintainInterval: '',//保养间隔（月）
            lastMaintainTime:'',//上次保养时间
            isScrap:'',//是否报废
            carImg:'',//车辆照片
            
      },
      fileList: [],
      rules: {
            // 车牌号码
            carNum: [
              { required: true, message: '请输入车牌号码', trigger: 'blur' },
            ],
            // 当前状态
            thisType: [
              { required: true, message: '请选择当前状态', trigger: 'change' },
            ],
            // 是否报废
            isScrap: [
              { required: true, message: '请选择是否报废', trigger: 'change' },
            ],
      },

      uploadImg1:'',//上传图片 车辆照片

    };
  },
  computed: {},
  watch: {},
  methods: {

    // blobToBase64(blob) {
		// 		return new Promise((resolve, reject) => {
		// 			const fileReader = new FileReader();
    //       console.log(fileReader,'===============fileReader');
		// 			fileReader.onload = (e) => {
		// 				resolve(e.target.result);
		// 			};
		// 			// readAsDataURL
		// 			fileReader.readAsDataURL(blob);
		// 			fileReader.onerror = () => {
		// 				reject(new Error('blobToBase64 error'));
		// 			};
		// 		});
		// 	},
    // 表格 多选反选
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    // 分页 (每页多少条)
    handleSizeChange(val) {
      // console.log(`每页 ${val} 条`);
      this.num = +val
    },
    // 分页 (当前页数)
    handleCurrentChange(val) {
      // console.log(`当前页: ${val}`);
      this.currentPage = val
    },

    // 切换
    tab1(){
        this.tab='查看全部数据'
        console.log(111);
    },
    tab2(){
        this.tab='管理员'
    },

    // 批量删除
    delAll(val) {
      console.log(val);
      this.$confirm("确定要删除选中的信息嘛?", "删除提醒", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          if (val == "") {
            this.$message({
              type: "info",
              message: "请选择需要删除的信息!",
            });
          } else {
            cardDelAll({ carId: val }).then((res) => {
                // 获取车辆信息数据
                getCarData().then((res) =>{
                    this.carData=res.data
                })
            });
            this.$message({
              type: "success",
              message: "删除成功!",
            });
          }
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },

    // 添加出弹窗
    addAlert(){
      this.dialogVisible=true;
    },
    // 添加弹窗关闭按钮
    handleClose(done) {
      // 清空输入框
      this.ruleForm.carNum=""
      this.ruleForm.carBrand=""
      this.ruleForm.carModel=""
      this.ruleForm.carType=""
      this.ruleForm.driver=""
      this.ruleForm.department=""
      this.ruleForm.purchaseTime=""
      this.ruleForm.price=""
      this.ruleForm.leaveFactoryTime=""
      this.ruleForm.carframeNum=""
      this.ruleForm.engineNum=""
      this.ruleForm.load=""
      this.ruleForm.seatNum=""
      this.ruleForm.oilConsumption=""
      this.ruleForm.gasDisplacement=""
      this.ruleForm.initialMileage=""
      this.ruleForm.thisMileage=""
      this.ruleForm.thisType=""
      this.ruleForm.remark=""
      this.ruleForm.oilType=""
      this.ruleForm.oilCardNum=""
      this.ruleForm.maintainMileage=""
      this.ruleForm.maintainInterval=""
      this.ruleForm.lastMaintainTime=""
      this.ruleForm.isScrap=""
      this.ruleForm.carImg=""
      this.dialogVisible=false;
    },
    // 添加中的提交
    submit(ruleForm) {
        console.log(ruleForm);

        if(ruleForm.carNum!=="" && ruleForm.thisType!=="" && ruleForm.isScrap!==""){
            addCarData({
                carNum: ruleForm.carNum, // 车牌号码
                carBrand: ruleForm.carBrand,// 车辆品牌
                carModel: ruleForm.carModel,// 车辆型号
                carType: ruleForm.carType,//车辆类型
                driver: ruleForm.driver,//驾驶员
                department:ruleForm.department,//所属部门
                purchaseTime: ruleForm.purchaseTime,//购置日期
                price:ruleForm.price,//购买价格（元）
                leaveFactoryTime:ruleForm.leaveFactoryTime,//出厂日期
                carframeNum:ruleForm.carframeNum,//车架号
                engineNum:ruleForm.engineNum,//发动机号
                load:ruleForm.load,//载重（吨）
                seatNum:ruleForm.seatNum,//座位数（座）
                oilConsumption:ruleForm.oilConsumption,//百公里耗油量（升）
                gasDisplacement:ruleForm.gasDisplacement,//排气量（升）
                initialMileage:ruleForm.initialMileage,//初始里程（公里）
                thisMileage: ruleForm.thisMileage, // 当前里程（公里）
                thisType: ruleForm.thisType,// 当前状态
                remark: ruleForm.remark,// 备注
                oilType: ruleForm.oilType,//油品类型
                oilCardNum: ruleForm.oilCardNum,//油卡号码
                maintainMileage:ruleForm.maintainMileage,//保养里程（公里）
                maintainInterval: ruleForm.maintainInterval,//保养间隔（月）
                lastMaintainTime:ruleForm.lastMaintainTime,//上次保养时间
                isScrap:ruleForm.isScrap,//是否报废
                carImg:ruleForm.carImg,//车辆照片
            }).then((res)=>{
                // 清空输入框
                ruleForm.carNum=""
                ruleForm.carBrand=""
                ruleForm.carModel=""
                ruleForm.carType=""
                ruleForm.driver=""
                ruleForm.department=""
                ruleForm.purchaseTime=""
                ruleForm.price=""
                ruleForm.leaveFactoryTime=""
                ruleForm.carframeNum=""
                ruleForm.engineNum=""
                ruleForm.load=""
                ruleForm.seatNum=""
                ruleForm.oilConsumption=""
                ruleForm.gasDisplacement=""
                ruleForm.initialMileage=""
                ruleForm.thisMileage=""
                ruleForm.thisType=""
                ruleForm.remark=""
                ruleForm.oilType=""
                ruleForm.oilCardNum=""
                ruleForm.maintainMileage=""
                ruleForm.maintainInterval=""
                ruleForm.lastMaintainTime=""
                ruleForm.isScrap=""
                ruleForm.carImg=""
                // 获取车辆信息数据
                getCarData().then((res) =>{
                    this.carData=res.data
                })
                this.dialogVisible=false;
            })
            this.$message({
                message: '提交成功啦~',
                type: 'success'
            });
        }else{
            this.$message.error('请输入必填项');
            return false;
        }
    },
    // 上传
    handleRemove(file, fileList) {
        console.log(file, fileList);
    },

    handlePreview(file) {
        console.log(file);
    },
    errFun(err, file, fileList){
      // this.blob = err.url
      console.log(file.url,'----------------------file.url');
    },

    // 刷新
    refresh(){
        // console.log('刷新');
        this.carData=[]
        setTimeout(()=>{
            // 获取车辆信息数据
            getCarData().then((res) =>{
                this.carData=res.data
            })
        })
        this.currentPage=1
        this.num=3
    },


    // async fileChange(file, fileList) {
    //   console.log(file, '--------filefilefile--------');
    //   this.urlInput = await file.response.data.imgUrl
    //   URL.createObjectURL(file.raw);
    //     console.log(this.imgurl);
    //   if (fileList.length > 0) {
    //   this.fileList = [fileList[fileList.length - 1]]
    //   }
    // },

    // 上传图片 车辆照片
    uploadChangeImg1(file){
      return new Promise((resolve,reject)=>{
        const fileReader=new FileReader();
        const imgUrl=URL.createObjectURL(file)
        console.log(imgUrl);
        fileReader.readAsDataURL(file);
        fileReader.onload=()=>{
          this.uploadImg1=fileReader.result
          reject()
        }
      })
    },

  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    // 获取车辆信息数据
    // getCarData().then((res) =>{
    //     let arr =res.data.map((item)=>{
    //       return {...item,carImg:item.carImg.split(',')}
    //     })
    //     // let arr2 = arr.forEach((item,index)=>{
    //     //   console.log(item.carImg,"-----item");
    //     //   return item
    //     // })
    //     this.carData = arr
    //     console.log(this.carData,"---------carData");
    // })

    // 获取车辆信息数据
    getCarData().then((res) =>{
        this.carData=res.data
        console.log(this.carData);
    })

    // this.blobToBase64(this.blob).then(res => {
		// 		// blob转base64
		// 		console.log('base64', res)
		// 	})

  },
  beforeCreate() {}, //生命周期 - 创建之前
  beforeMount() {}, //生命周期 - 挂载之前
  beforeUpdate() {}, //生命周期 - 更新之前
  updated() {}, //生命周期 - 更新之后
  beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {}, //生命周期 - 销毁完成
  activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
};
</script>
<style lang="scss">
/*@import url(); 引入公共css类*/
// 下拉菜单
.car_box {
  // 上传图片
  .uploadImg{
    width: 400px;
    // height: 300px;
  }
  .upload-demo{
    height: 40px;
    margin-bottom: 20px;
  }
  .top {
    height: 65px;
    border-top: 1px solid #ccc;
    border-bottom: 1px solid #ccc;
    padding: 22px;
    .el-dropdown-link {
      background: #eee;
      padding: 8px 12px;
      border-radius: 5px;
    }
    .pull-down {
      cursor: pointer;
    }
  }
  // 表格
  .main {
    height: calc(100vh - 50px - 65px - 60px);
    margin: 0px 20px;
    // 操作 全部数据
    .operateDiv {
      height: 60px;
      display: flex;
      justify-content: end;
      align-items: center;
      .item {
        margin: 0px 5px;
        font-size: 20px;
        cursor: pointer;
      }
    }

    // 操作 管理员
    .operateDiv2 {
      height: 60px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      // 左边
      .left {
        display: flex;
        align-items: center;
        // 添加
        .add {
          width: 95px;
          height: 30px;
          background-color: #0db3a6;
          border-radius: 3px;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-right: 20px;
          i {
            color: #fff;
            cursor: pointer;
            padding-right: 5px;
          }
          button {
            color: #fff;
            background-color: #0db3a6;
            outline: none;
            border: none;
            cursor: pointer;
          }
        }
        .del {
          margin-right: 20px;
        }
      }
      // 图标
      .right {
        .item {
          margin: 0px 5px;
          font-size: 20px;
          cursor: pointer;
        }
      }
    }
  }
  // 分页
  .footer {
    border-top: 1px solid #eee;
    height: 60px;
    display: flex;
    justify-content: end;
    align-items: center;
    padding: 0px 20px;
  }
  // 添加弹窗
  .showAll_dialog {
    display: flex;
    justify-content: center;
    align-items: Center;
    overflow: hidden;
    .el-dialog {
      margin: 0 auto !important;
      height: 100%;
      overflow: hidden;
      .el-dialog__body {
        position: absolute;
        left: 0;
        top: 55px;
        bottom: 0;
        right: 0;
        padding: 0;
        z-index: 1;
        overflow: hidden;
        // overflow-y: auto;
      }
    }
    .el-dialog__header {
      background: #0db3a6;
    }
    .el-dialog__title {
      color: aliceblue;
    }
    // 填写信息
    .main {
      height: calc(100vh - 55px - 60px);
      overflow: hidden;
      .content {
        height: 100%;
        overflow: auto;
        .demo-ruleForm {
          padding: 20px;
          .inp {
            width: 350px;
            height: 30px;
          }
          .textarea {
            width: 550px;
            height: 130px;
            padding: 8px;
            resize: none;
            outline: #409eff;
            border: 1px solid #ccc;
            border-radius: 5px;
          }
          .uploading {
            display: flex;
            // background-color: pink;
            .img {
              width: 300px;
              height: 40px;
              color: #ccc;
              border: 1px dashed #ccc;
              margin-right: 10px;
              .imgIcon {
                color: #0db3a6;
                font-size: 15px;
                margin-right: 5px;
              }
            }
            .QRcode {
              width: 40px;
              height: 40px;
              color: #ccc;
              border: 1px dashed #ccc;
              margin-right: 20px;
            }
          }
          .tit {
            padding-bottom: 15px;
            padding-left: 5px;
            border-bottom: 1px solid #ccc;
            margin-bottom: 20px;
            color: #1f2d3d;
            font-weight: 600;
            font-size: 15px;
          }
        }
      }
    }

    // 提交
    .footer {
      border-top: 1px dashed #ccc;
      height: 60px;
      display: flex;
      align-items: center;
      padding: 0px 20px;
      button {
        color: #fff;
        background-color: #0db3a6;
        outline: none;
        border: none;
        width: 120px;
        height: 32px;
        border-radius: 3px;
        cursor: pointer;
      }
    }
  }
}
</style>