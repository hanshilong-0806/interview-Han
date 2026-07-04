<template>
  <!-- 驾驶员信息 -->
  <div class="box">
    <div>
      <!-- 下拉菜单 -->
      <div class="top">
        <el-dropdown class="pull-down" trigger="click">
          <span class="el-dropdown-link">
            <i class="el-icon-s-order"></i>
              {{tab}}
            <i class="el-icon-arrow-down el-icon--right"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item icon="el-icon-s-order" @click.native="tab1">直接提交数据</el-dropdown-item>
            <el-dropdown-item icon="el-icon-s-order" @click.native="tab2">查看全部数据</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>


      <!-- 直接提交数据 -->
      <div class="submitDiv" v-if="tab==='直接提交数据'">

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
              <!-- 驾驶员信息 -->
              <div class="tit">驾驶员信息</div>

              <!-- 驾驶员姓名 -->
              <el-form-item label="驾驶员姓名" prop="driverName">
                <el-input
                  class="inp"
                  v-model="ruleForm.driverName"
                  placeholder="请输入驾驶员姓名"
                ></el-input>
              </el-form-item>
              <!-- 所属车队 -->
              <el-form-item label="所属车队" prop="motorcade">
                <el-select
                  class="inp"
                  v-model="ruleForm.motorcade"
                  placeholder="请选择车队"
                >
                  <el-option label="1车队" value="1车队"></el-option>
                  <el-option label="2车队" value="2车队"></el-option>
                  <el-option label="3车队" value="3车队"></el-option>
                  <el-option label="4车队" value="4车队"></el-option>
                  <el-option label="5车队" value="5车队"></el-option>
                </el-select>
              </el-form-item>
              <!-- 身份证号码 -->
              <el-form-item label="身份证号码" prop="idNumber">
                <el-input
                  class="inp"
                  v-model="ruleForm.idNumber"
                  placeholder="请输入驾驶员身份证号码"
                ></el-input>
              </el-form-item>
              <!-- 出生日期 -->
              <el-form-item label="出生日期" prop="birthDate">
                <el-date-picker
                  v-model="ruleForm.birthDate"
                  type="date"
                  placeholder="请输入出生日期"
                  class="inp"
                ></el-date-picker>
              </el-form-item>
              <!-- 性别 -->
              <el-form-item label="性别" prop="sex">
                <el-radio-group v-model="ruleForm.sex">
                  <el-radio label="男"></el-radio>
                  <el-radio label="女"></el-radio>
                </el-radio-group>
              </el-form-item>
              <!-- 文化程度 -->
              <el-form-item label="文化程度" prop="standardOfCulture">
                <el-select
                  class="inp"
                  v-model="ruleForm.standardOfCulture"
                  placeholder="请选择文化程度"
                >
                  <el-option label="本科" value="本科"></el-option>
                  <el-option label="大专" value="大专"></el-option>
                  <el-option label="中专" value="中专"></el-option>
                  <el-option label="初中" value="初中"></el-option>
                  <el-option label="小学" value="小学"></el-option>
                </el-select>
              </el-form-item>
              <!-- 联系电话 -->
              <el-form-item label="联系电话" prop="phone">
                <el-input
                  class="inp"
                  type="text"
                  v-model="ruleForm.phone"
                  placeholder="请输入联系电话"
                ></el-input>
              </el-form-item>
              <!-- 驾驶员状态 -->
              <el-form-item label="驾驶员状态" prop="driverState">
                <el-select
                  class="inp"
                  v-model="ruleForm.driverState"
                  placeholder="请选择驾驶员状态"
                >
                  <el-option label="空闲" value="空闲"></el-option>
                  <el-option label="出车" value="出车"></el-option>
                  <el-option label="请假" value="请假"></el-option>
                  <el-option label="离职" value="离职"></el-option>
                </el-select>
              </el-form-item>

              <!-- 驾驶证信息 -->
              <div class="tit">驾驶证信息</div>

              <!-- 驾驶证号码 -->
              <el-form-item label="驾驶证号码" prop="drivingLicenceNum">
                <el-input
                  class="inp"
                  v-model="ruleForm.drivingLicenceNum"
                  placeholder="请输入驾驶证号码"
                ></el-input>
              </el-form-item>
              <!-- 准驾车型 -->
              <el-form-item label="准驾车型" prop="carType">
                <el-select
                  class="inp"
                  v-model="ruleForm.carType"
                  placeholder="请选择准驾车型"
                >
                  <el-option label="A1" value="A1"></el-option>
                  <el-option label="A2" value="A2"></el-option>
                  <el-option label="B1" value="B1"></el-option>
                  <el-option label="B2" value="B2"></el-option>
                  <el-option label="C1" value="C1"></el-option>
                  <el-option label="C3" value="C3"></el-option>
                </el-select>
              </el-form-item>
              <!-- 初次领证日期 -->
              <el-form-item label="初次领证日期" prop="firstDate">
                <el-date-picker
                  v-model="ruleForm.firstDate"
                  type="date"
                  placeholder="请输入初次领证日期"
                  class="inp"
                ></el-date-picker>
              </el-form-item>
              <!-- 有效期限 -->
              <el-form-item label="有效期限" prop="validPeriod">
                <el-date-picker
                  v-model="ruleForm.validPeriod"
                  type="date"
                  placeholder="请输入有效期限"
                  class="inp"
                ></el-date-picker>
              </el-form-item>

              <!-- 从业资格证信息 -->
              <div class="tit">从业资格证信息</div>

              <!-- 从业资格证号码 -->
              <el-form-item label="从业资格证号码" prop="qualificationNum">
                <el-input
                  class="inp"
                  v-model="ruleForm.qualificationNum"
                  placeholder="请输入从业资格证号码"
                ></el-input>
              </el-form-item>
              <!-- 从业资格证类别 -->
              <el-form-item label="从业资格证类别" prop="qualificationType">
                <el-select
                  class="inp"
                  v-model="ruleForm.qualificationType"
                  placeholder="请选择从业资格证类别"
                >
                  <el-option label="旅客" value="旅客"></el-option>
                  <el-option label="普通货物" value="普通货物"></el-option>
                  <el-option label="出租车驾驶员" value="出租车驾驶员"></el-option>
                </el-select>
              </el-form-item>
              <!-- 初次领证日期 -->
              <el-form-item label="初次领证日期" prop="qualificationDate">
                <el-date-picker
                  v-model="ruleForm.qualificationDate"
                  type="date"
                  placeholder="请输入初次领证日期"
                  class="inp"
                ></el-date-picker>
              </el-form-item>
              <!-- 有效期限 -->
              <el-form-item label="有效期限" prop="qualificationPeriod">
                <el-date-picker
                  v-model="ruleForm.qualificationPeriod"
                  type="date"
                  placeholder="请输入有效期限"
                  class="inp"
                ></el-date-picker>
              </el-form-item>

              <!-- 附件 -->
              <div class="tit">附件</div>
              
              <!-- 身份证 -->
              <el-form-item label="身份证" prop="qualificationPeriod">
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
              <!-- 驾驶证 -->
              <el-form-item label="驾驶证" prop="qualificationPeriod">
                <el-upload
                  class="upload-demo"
                  action="https://jsonplaceholder.typicode.com/posts/"
                  :on-preview="handlePreview"
                  :on-remove="handleRemove"
                  :file-list="fileList"
                  list-type="picture"
                  :before-upload="uploadChangeImg2"
                  :limit="1"
                >
                <div class="uploading">
                    <div class="img">
                      <i class="el-icon-picture imgIcon"></i>
                      <span>请选择图片,单张20MB以内</span>
                  </div>
                  <div class="QRcode">
                      <i class="el-icon-s-grid"></i>
                  </div>
                </div>
                </el-upload>
                <img :src="uploadImg2" alt="" v-if="uploadImg2"  class="uploadImg">
              </el-form-item>
              <!-- 从业资格证 -->
              <el-form-item label="从业资格证" prop="qualificationPeriod">
                <el-upload
                  class="upload-demo"
                  action="https://jsonplaceholder.typicode.com/posts/"
                  :on-preview="handlePreview"
                  :on-remove="handleRemove"
                  :file-list="fileList"
                  list-type="picture"
                  :before-upload="uploadChangeImg3"
                  :limit="1"
                >
                <div class="uploading">
                    <div class="img">
                      <i class="el-icon-picture imgIcon"></i>
                      <span>请选择图片,单张20MB以内</span>
                  </div>
                  <div class="QRcode">
                      <i class="el-icon-s-grid"></i>
                  </div>
                </div>
                </el-upload>
                <img :src="uploadImg3" alt="" v-if="uploadImg3"  class="uploadImg">
              </el-form-item>
              <!-- 驾驶员聘用合同 -->
              <el-form-item label="驾驶员聘用合同" prop="qualificationPeriod">
                <el-upload
                  class="upload-demo"
                  action="https://jsonplaceholder.typicode.com/posts/"
                  :on-preview="handlePreview"
                  :on-remove="handleRemove"
                  :file-list="fileList"
                  list-type="picture"
                  :before-upload="uploadChangeImg4"
                  :limit="1"
                >
                <div class="uploading">
                    <div class="img">
                      <i class="el-icon-picture imgIcon"></i>
                      <span>请选择图片,单张20MB以内</span>
                  </div>
                  <div class="QRcode">
                      <i class="el-icon-s-grid"></i>
                  </div>
                </div>
                </el-upload>
                <img :src="uploadImg4" alt="" v-if="uploadImg4"  class="uploadImg">
              </el-form-item>

            </el-form>
          </div>
        </div>
        <!-- 提交 -->
        <div class="footer"  @click="submit(ruleForm)">
          <button class="submit">提交</button>
        </div>
            
      </div>

        <!-- 查看全部数据 -->
        <div class="tableDiv" v-if="tab==='查看全部数据'">
            
            <!-- 表格 -->
            <div class="main">
                <!-- 操作行 -->
                <div class="operateDiv">
                  <!-- 左边 -->
                  <div class="left">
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
                    :data="driverData.slice((currentPage-1)*num,num*currentPage)"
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
                    <el-table-column
                    label="驾驶员姓名"
                    align="center"
                    show-overflow-tooltip
                    min-width="105px"
                    >
                    <template slot-scope="scope">{{ scope.row.driverName }}</template>
                    </el-table-column>
                    <el-table-column
                    prop="motorcade"
                    label="所属车队"
                    show-overflow-tooltip
                    align="center"
                    min-width="105px"
                    sortable
                    ></el-table-column>
                    <el-table-column
                    prop="idNumber"
                    label="身份证号码"
                    show-overflow-tooltip
                    align="center"
                    min-width="150px"
                    ></el-table-column>
                    <el-table-column
                    prop="birthDate"
                    label="出生日期"
                    show-overflow-tooltip
                    align="center"
                    min-width="150px"
                    sortable
                    ></el-table-column>
                    <el-table-column
                    prop="sex"
                    label="性别"
                    show-overflow-tooltip
                    align="center"
                    min-width="105px"
                    ></el-table-column>
                    <el-table-column
                    prop="standardOfCulture"
                    label="文化程度"
                    align="center"
                    ></el-table-column>
                    <el-table-column
                    prop="submitPerson"
                    label="联系电话"
                    show-overflow-tooltip
                    align="center"
                    min-width="120px"
                    ></el-table-column>
                    <el-table-column
                    prop="driverState"
                    label="驾驶员状态"
                    show-overflow-tooltip
                    align="center"
                    min-width="105px"
                    ></el-table-column>

                    <el-table-column
                    prop="drivingLicenceNum"
                    label="驾驶证号码"
                    show-overflow-tooltip
                    align="center"
                    min-width="150px"
                    ></el-table-column>
                    <el-table-column
                    prop="carType"
                    label="准驾车型"
                    show-overflow-tooltip
                    align="center"
                    min-width="105px"
                    ></el-table-column>
                    <el-table-column
                    prop="firstDate"
                    label="初次领证日期"
                    show-overflow-tooltip
                    align="center"
                    min-width="150px"
                    sortable
                    ></el-table-column>
                    <el-table-column
                    prop="validPeriod"
                    label="有效期限"
                    show-overflow-tooltip
                    align="center"
                    min-width="150px"
                    sortable
                    ></el-table-column>
                    <el-table-column
                    prop="qualificationNum"
                    label="从业资格证号码"
                    show-overflow-tooltip
                    align="center"
                    min-width="150px"
                    sortable
                    ></el-table-column>
                    <el-table-column
                    prop="qualificationType"
                    label="从业资格证类别"
                    show-overflow-tooltip
                    align="center"
                    min-width="150px"
                    ></el-table-column>
                    <el-table-column
                    prop="qualificationDate"
                    label="初次领证日期"
                    show-overflow-tooltip
                    align="center"
                    min-width="120px"
                    ></el-table-column>
                    <el-table-column
                    prop="qualificationPeriod"
                    label="有效期限"
                    show-overflow-tooltip
                    align="center"
                    min-width="120px"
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
                :total="driverData.length"
                ></el-pagination>
            </div>
      
        </div>


    </div>
  </div>
</template>

<script>
import { getDriverData , driverDelAll , addDriverData } from '../../../../api/jun-api'
export default {
  //import引入的组件需要注入到对象中才能使用
  components: {},
  data() {

    // 表单电话验证
    let validatePhone = (rule,value,callback)=>{
      /*console.log(rule);
      console.log(value);
      console.log(callback);*/
      if (!value){
        callback(new Error('手机号不能为空！'));
      }
      //使用正则表达式进行验证手机号码
      if (!/^1[3456789]\d{9}$/.test(value)){
        callback(new Error('手机号不正确！'));
      }
    }

    // 表单身份证验证
    let cardIdNo = (rule, value, callback) => {
      if (!value) {
        return callback(new Error('身份证号不能为空'));
      } else {
        let reg = /((^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$))/;
        if (!reg.test(value)) {
          callback(new Error('请输入正确的身份证号'));
        } else {
          callback();
        }
      }
    };

    //这里存放数据
    return {
        // 驾驶员信息
        driverData:[],

        // 切换 直接提交数据 查看全部数据
        tab:'直接提交数据',

        // 直接提交数据 !!!
        labelPosition:'top', //表单的对齐方式
        ruleForm: {
            driverName: '', // 驾驶员姓名
            motorcade: '',// 所属车队
            idNumber: '',// 身份证号码
            birthDate: '',//出生日期
            sex: '',//性别
            standardOfCulture:'',//文化程度
            phone: '',//电话
            driverState:'',//驾驶员状态
            drivingLicenceNum:'',//驾驶证号码
            carType:'',//准驾车型
            firstDate:'',//初次领证日期
            validPeriod:'',//有效期限
            qualificationNum:'',//从业资格证号码
            qualificationType:'',//从业资格证类别
            qualificationDate:'',//初次领证日期
            qualificationPeriod:'',//有效期限
            
        },
        fileList: [],
        rules: {
            // 驾驶员姓名
            driverName: [
              { required: true, message: '请输入驾驶员姓名', trigger: 'blur' },
            ],
            // 所属车队
            motorcade: [
              { required: true, message: '请选择所属车队', trigger: 'change' },
            ],
            // 身份证号码
            idNumber: [
              { required: true, message: '请输入驾驶员身份证号码', trigger: 'change' },
            ],
            //出生日期
            birthDate:[
                { type: 'date',required: true,message: '请选择出生日期',trigger: 'change' },
            ],
            //性别
            sex: [
              { required: true, message: '请选择活动资源', trigger: 'change' }
            ],
            // 驾驶员状态
            driverState: [
              { required: true, message: '请选择性别', trigger: 'change' },
            ],
            // 电话验证
            phone: [
              { required: true, validator: validatePhone, trigger: 'blur' }
            ],
            // 身份证
            idNumber: [
              { required: true, trigger: 'blur', validator: cardIdNo }
            ],
        },

        // 查看全部数据 !!!
        currentPage: 1, // 当前页码
        num: 3, // 每页条数

        multipleSelection: [],//表格批量删除

        uploadImg1:'',//上传图片 身份经
        uploadImg2:'',//上传图片 驾驶证
        uploadImg3:'',//上传图片 从业资格证
        uploadImg4:'',//上传图片 驾驶员聘用合同

    };
  },
  computed: {},
  watch: {},
  methods: {
    // 直接提交数据
    // 提交
    submit(ruleForm) {
      if (ruleForm.driverName!=="" && ruleForm.motorcade!=="" && ruleForm.idNumber!=="" && ruleForm.birthDate!=="" && ruleForm.sex!=="" && ruleForm.driverState!=="" && ruleForm.phone!=="" && ruleForm.idNumber!=="") {
          addDriverData({
                driverName:ruleForm.driverName,
                motorcade:ruleForm.motorcade,
                idNumber:ruleForm.idNumber,
                birthDate:ruleForm.birthDate,
                sex:ruleForm.sex,
                standardOfCulture:ruleForm.standardOfCulture,
                phone:ruleForm.phone,
                driverState:ruleForm.driverState,
                drivingLicenceNum:ruleForm.drivingLicenceNum,
                carType:ruleForm.carType,
                firstDate:ruleForm.firstDate,
                validPeriod:ruleForm.validPeriod,
                qualificationNum:ruleForm.qualificationNum,
                qualificationType:ruleForm.qualificationType,
                qualificationDate:ruleForm.qualificationDate,
                qualificationPeriod:ruleForm.qualificationPeriod,
            }).then((res)=>{
                // 清空输入框
                ruleForm.driverName=''
                ruleForm.motorcade=''
                ruleForm.idNumber=''
                ruleForm.birthDate=''
                ruleForm.sex=''
                ruleForm.standardOfCulture=''
                ruleForm.phone=''
                ruleForm.driverState=''
                ruleForm.drivingLicenceNum=''
                ruleForm.carType=''
                ruleForm.firstDate=''
                ruleForm.validPeriod=''
                ruleForm.qualificationNum=''
                ruleForm.qualificationType=''
                ruleForm.qualificationDate=''
                ruleForm.qualificationPeriod=''
                // 获取驾驶员信息数据
                getDriverData().then((res) =>{
                    this.driverData=res.data
                })
            })
            this.$message({
                message: '提交成功啦~',
                type: 'success'
            });
        } else {
          this.$message.error('请输入必填信息');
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

    // 查看全部数据
    // 表格 多选反选
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    // 分页 (每页多少条)
    handleSizeChange(val) {
        //console.log(`每页 ${val} 条`);
        this.num = +val
    },
    // 分页 (当前页数)
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.currentPage = val
    },

    // 切换
    tab1(){
        this.tab='直接提交数据'
    },
    tab2(){
        this.tab='查看全部数据'
        // 清空输入框
        this.ruleForm.driverName=''
        this.ruleForm.motorcade=''
        this.ruleForm.idNumber=''
        this.ruleForm.birthDate=''
        this.ruleForm.sex=''
        this.ruleForm.standardOfCulture=''
        this.ruleForm.phone=''
        this.ruleForm.driverState=''
        this.ruleForm.drivingLicenceNum=''
        this.ruleForm.carType=''
        this.ruleForm.firstDate=''
        this.ruleForm.validPeriod=''
        this.ruleForm.qualificationNum=''
        this.ruleForm.qualificationType=''
        this.ruleForm.qualificationDate=''
        this.ruleForm.qualificationPeriod=''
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
            driverDelAll({ driverId: val }).then((res) => {
                // 获取驾驶员信息数据
                getDriverData().then((res) =>{
                    this.driverData=res.data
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

    // 刷新
    refresh(){
        // console.log('刷新');
        this.driverData=[]
        setTimeout(()=>{
            // 获取驾驶员信息数据
            getDriverData().then((res) =>{
                this.driverData=res.data
            })
        },0)
        this.currentPage=1
        this.num=3
    },

    // 上传图片 身份经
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
    // 上传图片 驾驶证
    uploadChangeImg2(file){
      return new Promise((resolve,reject)=>{
        const fileReader=new FileReader();
        const imgUrl=URL.createObjectURL(file)
        console.log(imgUrl);
        fileReader.readAsDataURL(file);
        fileReader.onload=()=>{
          this.uploadImg2=fileReader.result
          reject()
        }
      })
    },
    // 上传图片 从业资格证
    uploadChangeImg3(file){
      return new Promise((resolve,reject)=>{
        const fileReader=new FileReader();
        const imgUrl=URL.createObjectURL(file)
        fileReader.readAsDataURL(file);
        fileReader.onload=()=>{
          this.uploadImg3=fileReader.result
          reject()
        }
      })
    },
    // 上传图片 驾驶员聘用合同
    uploadChangeImg4(file){
      return new Promise((resolve,reject)=>{
        const fileReader=new FileReader();
        const imgUrl = URL.createObjectURL(file)
        fileReader.readAsDataURL(file);
        fileReader.onload=()=>{
          this.uploadImg4=fileReader.result
          reject()
        }
      })

    },

    
  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    // 获取驾驶员信息数据
    getDriverData().then((res) =>{
        this.driverData=res.data
    })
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
<style scoped lang="scss">
/*@import url(); 引入公共css类*/

// 上传图片
.uploadImg{
  width: 400px;
  // height: 300px;
}
.upload-demo{
  height: 40px;
  margin-bottom: 20px;
}
// 下拉菜单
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
  .pull-down{
    cursor: pointer;
  }
}
// 直接提交数据
.submitDiv{
  // 填写信息
  .main {
    height: calc(100vh - 50px - 65px - 60px);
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
        .uploading{
              display: flex;
              // background-color: pink;
              .img{
                  width: 300px;
                  height: 40px;
                  color: #ccc;
                  border: 1px dashed #ccc;
                  margin-right:10px;
                  .imgIcon{
                      color: #0db3a6;
                      font-size:15px;
                      margin-right:5px;
                  }
              }
              .QRcode{
                  width: 40px;
                  height: 40px;
                  color: #ccc;
                  border: 1px dashed #ccc;
                  margin-right:20px;
              }
        }
        .tit{
              padding-bottom:15px;
              padding-left:5px;
              border-bottom: 1px solid #ccc;
              margin-bottom:20px;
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

// 查看全部数据
.tableDiv{
    // 表格
    .main {
        height: calc(100vh - 50px - 65px - 60px);
        margin: 0px 20px;
        // 操作
        .operateDiv {
          height: 60px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          // 左边
          .left{
              display: flex;
              align-items: center;
              // 删除
              .del{
                  width: 95px;
                  height: 30px;
                  background-color: rgb(222, 67, 67);
                  border-radius: 3px;
                  cursor: pointer;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  margin-right:20px;
                  i{
                  color: #fff;
                  cursor: pointer;
                  padding-right:5px;
                  }
                  span {
                  color: #fff;
                  cursor: pointer;
                  }
              }
          }
          // 图标
          .right{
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
}
</style>