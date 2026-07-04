<template>
  <!-- 车辆配件信息 -->
  <div class="accessoriesBox">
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

              <!-- 配件编码 -->
              <el-form-item label="配件编码" prop="accessoriesNum">
                <el-input
                  class="inp"
                  v-model="ruleForm.accessoriesNum"
                  placeholder="请输入配件编码"
                ></el-input>
              </el-form-item>
              <!-- 配件名称 -->
              <el-form-item label="配件名称" prop="accessoriesName">
                <el-input
                  class="inp"
                  v-model="ruleForm.accessoriesName"
                  placeholder="请输入配件名称"
                ></el-input>
              </el-form-item>
              <!-- 规格型号 -->
              <el-form-item label="规格型号" prop="ruleModel">
                <el-input
                  class="inp"
                  v-model="ruleForm.ruleModel"
                  placeholder="请输入规格型号"
                ></el-input>
              </el-form-item>
              <!-- 计量单位 -->
              <el-form-item label="计量单位" prop="unitOfMeasurement">
                <el-input
                  class="inp"
                  v-model="ruleForm.unitOfMeasurement"
                  placeholder="请输入计量单位"
                ></el-input>
              </el-form-item>
              <!-- 默认价格 -->
              <el-form-item label="默认价格" prop="price">
                <!-- <el-input-number
                  class="inp"
                  v-model="ruleForm.price"
                  :min="0"
                  :controls="false"
                /> -->
                <el-input v-model="ruleForm.price" placeholder="默认价格" class="inp"
                    onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')">
                </el-input>
              </el-form-item>
              <!-- 备注 -->
              <el-form-item label="备注" prop="remark">
                <textarea
                  class="textarea"
                  v-model="ruleForm.remark"
                  placeholder="请填写备注"
                ></textarea>
              </el-form-item>
            </el-form>
          </div>
        </div>
        <!-- 提交 -->
        <div class="footer" @click="submit(ruleForm)">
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
                    :data="accessoriesData.slice((currentPage-1)*num,num*currentPage)"
                    tooltip-effect="dark"
                    style="width: 100%"
                    class="table"
                    @selection-change="handleSelectionChange"
                    :border="true"
                    height="calc(100vh - 50px - 65px - 60px - 60px)"
                    :stripe="true"
                    @row-click="handle"
                >
                    <el-table-column
                    type="selection"
                    width="55"
                    align="center"
                    ></el-table-column>
                    <el-table-column
                    label="配件编码"
                    align="center"
                    sortable
                    show-overflow-tooltip
                    min-width="105px"
                    >
                    <template slot-scope="scope">{{ scope.row.accessoriesNum }}</template>
                    </el-table-column>
                    <el-table-column
                    prop="accessoriesName"
                    label="配件名称"
                    show-overflow-tooltip
                    align="center"
                    min-width="105px"
                    ></el-table-column>
                    <el-table-column
                    prop="unitOfMeasurement"
                    label="计量单位"
                    show-overflow-tooltip
                    align="center"
                    min-width="105px"
                    ></el-table-column>
                    <el-table-column
                    prop="price"
                    label="默认价格"
                    show-overflow-tooltip
                    align="center"
                    min-width="105px"
                    sortable
                    ></el-table-column>
                    <el-table-column
                    prop="remark"
                    label="备注"
                    show-overflow-tooltip
                    align="center"
                    min-width="105px"
                    ></el-table-column>
                    <el-table-column
                    prop="submitPerson"
                    label="提交人"
                    align="center"
                    ></el-table-column>
                    <el-table-column
                    prop="submitTime"
                    label="提交时间"
                    show-overflow-tooltip
                    align="center"
                    sortable
                    min-width="105px"
                    ></el-table-column>
                    <el-table-column
                    prop="updateTime"
                    label="更新时间"
                    show-overflow-tooltip
                    align="center"
                    sortable
                    min-width="105px"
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
                :total="accessoriesData.length"
                ></el-pagination>
            </div>
      
        </div>


      <!-- 点击table出弹窗 -->
      <div class="showAll_dialog2">
          <!-- ----- 查看 ----- -->
          <el-dialog title="油卡信息" :visible.sync="outerVisible" top="0">
              <!-- !! ----- 编辑信息按钮 ----- !! -->
              <div class="tit" type="primary" @click="innerVisible = true">
                  <i class="el-icon-edit-outline"></i>
                  <span>编辑</span>
              </div>
              <!-- 查看信息 -->
              <div class="main">
                  <div class="content">
                      <el-form
                          :model="compileData"
                          :rules="rules"
                          ref="ruleForm"
                          label-width="100px"
                          class="demo-ruleForm"
                          :label-position="labelPosition"
                      >
                          <!-- 配件名称 -->
                          <div>
                              <div class="tit">
                                  <p>配件名称</p>
                                  <p class="content">{{compileData.accessoriesName}}</p>
                              </div>
                          </div>
                          <!-- 配件编码 -->
                          <div>
                              <div class="tit">
                                  <p>配件编码</p>
                                  <p class="content">{{compileData.accessoriesNum}}</p>
                              </div>
                          </div>
                          <!-- 规格型号 -->
                          <div>
                              <div class="tit">
                                  <p>规格型号</p>
                                  <p class="content">{{compileData.ruleModel}}</p>
                              </div>
                          </div>
                          <!-- 计量单位 -->
                          <div>
                              <div class="tit">
                                  <p>计量单位</p>
                                  <p class="content">{{compileData.unitOfMeasurement}}</p>
                              </div>
                          </div>
                          <!-- 默认价格 -->
                          <div>
                              <div class="tit">
                                  <p>默认价格</p>
                                  <p class="content">{{compileData.price}}</p>
                              </div>
                          </div>
                          <!-- 备注 -->
                          <div>
                              <div class="tit">
                                  <p>备注</p>
                                  <p class="content">{{compileData.remark}}</p>
                              </div>
                          </div>
                          <div>
                              <p class="con"><span>提交人:</span>{{compileData.submitPerson}}</p>
                              <p class="con"><span>提交时间:</span>{{compileData.submitTime}}</p>
                              <p class="con"><span>更新时间:</span>{{compileData.updateTime}}</p>
                          </div>
                          
                      </el-form>
                  </div>
              </div>
          </el-dialog>
          <!-- ----- 编辑 ----- -->
          <el-dialog
          width="50%"
          title="编辑信息"
          :visible.sync="innerVisible"
          >
          <!-- 编辑信息 -->
          <div class="main">
            <div class="content">
              <el-form
                :model="compileData"
                :rules="rules"
                ref="compileData"
                label-width="100px"
                class="demo-ruleForm"
                :label-position="labelPosition"
              >

                <!-- 配件编码 -->
                <el-form-item label="配件编码" prop="accessoriesNum">
                  <el-input
                    class="inp"
                    v-model="compileData.accessoriesNum"
                    placeholder="请输入配件编码"
                  ></el-input>
                </el-form-item>
                <!-- 配件名称 -->
                <el-form-item label="配件名称" prop="accessoriesName">
                  <el-input
                    class="inp"
                    v-model="compileData.accessoriesName"
                    placeholder="请输入配件名称"
                  ></el-input>
                </el-form-item>
                <!-- 规格型号 -->
                <el-form-item label="规格型号" prop="ruleModel">
                  <el-input
                    class="inp"
                    v-model="compileData.ruleModel"
                    placeholder="请输入规格型号"
                  ></el-input>
                </el-form-item>
                <!-- 计量单位 -->
                <el-form-item label="计量单位" prop="unitOfMeasurement">
                  <el-input
                    class="inp"
                    v-model="compileData.unitOfMeasurement"
                    placeholder="请输入计量单位"
                  ></el-input>
                </el-form-item>
                <!-- 默认价格 -->
                <el-form-item label="默认价格" prop="price">
                  <el-input v-model="compileData.price" placeholder="默认价格" class="inp"
                      onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')">
                  </el-input>
                </el-form-item>
                <!-- 备注 -->
                <el-form-item label="备注" prop="remark">
                  <textarea
                    class="textarea"
                    v-model="compileData.remark"
                    placeholder="请填写备注"
                  ></textarea>
                </el-form-item>
              </el-form>
            </div>
          </div>
            
          <!-- 提交 -->
          <div class="footer">
              <el-button class="submit" @click="compile(compileData)">提交</el-button>
              <el-button class="compileCancel" @click="compileCancel(compileData)">取消</el-button>
          </div>
          </el-dialog>
      </div>


      
    </div>
  </div>
</template>

<script>
import { getAccessoriesData , addAccessoriesData , accessoriesDelAll , compileAccessoriesData } from '../../../../api/jun-api'
export default {
  //import引入的组件需要注入到对象中才能使用
  components: {},
  data() {
    //这里存放数据
    return {
        // 车辆配件数据
        accessoriesData:[],

        // 切换 直接提交数据 查看全部数据
        tab:'直接提交数据',

        // 直接提交数据 !!!
        labelPosition:'top', //表单的对齐方式
        ruleForm: {
            accessoriesName:'',//配件名称
            accessoriesNum:'',//配件编码
            ruleModel:'',//规格型号
            unitOfMeasurement :'',//计量单位
            price:'',//默认价格
            remark:"",//备注
        },
        rules: {
            // 配件名称
            accessoriesName: [
                { required: true, message: '请输入配件名称', trigger: 'blur' },
            ],
        },

        // 查看全部数据 !!!
        currentPage: 1, // 当前页码
        num: 3, // 每页条数
        multipleSelection: [],//表格 全选反选 批量删除

        // 查看 编辑 当前行数据
        compileData:"",
        // 嵌套对话框开关
        outerVisible: false,
        innerVisible: false,

    };
  },
  computed: {},
  watch: {},
  methods: {

    // 直接提交数据
    // 提交
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          alert('submit!');
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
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
        this.ruleForm.accessoriesName=""
        this.ruleForm.accessoriesNum=""
        this.ruleForm.ruleModel=""
        this.ruleForm.unitOfMeasurement=""
        this.ruleForm.price=""
        this.ruleForm.remark=""
    },

    // 添加中的提交
    submit(ruleForm) {
        console.log(ruleForm);
        if(ruleForm.accessoriesName!==""){
            addAccessoriesData({
                accessoriesName:ruleForm.accessoriesName,
                accessoriesNum:ruleForm.accessoriesNum,
                ruleModel:ruleForm.ruleModel,
                unitOfMeasurement:ruleForm.unitOfMeasurement,
                price:ruleForm.price,
                remark:ruleForm.remark,
            }).then((res)=>{
                // 清空输入框
                ruleForm.accessoriesName=""
                ruleForm.accessoriesNum=""
                ruleForm.ruleModel=""
                ruleForm.unitOfMeasurement=""
                ruleForm.price=""
                ruleForm.remark=""
                // 获取车辆配件信息数据
                getAccessoriesData().then((res) =>{
                  this.accessoriesData=res.data
                })
                this.dialogVisible=false;
            })
            this.$message({
                message: '提交成功啦~',
                type: 'success'
            });
        }else{
            this.$message.error('请输入必填信息');
            return false;
        }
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
            accessoriesDelAll({ accessoriesId: val }).then((res) => {
                // 获取车辆配件信息数据
                getAccessoriesData().then((res) =>{
                  this.accessoriesData=res.data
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

    // table点击查看
    handle(row){
        console.log(row,"---table点击事件");
        // 当前行的数据
        this.compileData=JSON.parse(JSON.stringify(row));
        // 打开弹窗
        this.outerVisible = true
        
    },

    // 编辑中的提交
    compile(data){
        console.log(data,"----编辑");
        if(data.accessoriesName!==""){
            compileAccessoriesData({
                accessoriesName:data.accessoriesName,
                accessoriesNum:data.accessoriesNum,
                ruleModel:data.ruleModel,
                unitOfMeasurement:data.unitOfMeasurement,
                price:data.price,
                remark:data.remark,
                accessoriesId:data.accessoriesId,
            }).then((res)=>{
                // 获取车辆配件信息数据
                getAccessoriesData().then((res) =>{
                  this.accessoriesData=res.data
                })
                this.innerVisible=false;
            })
            this.$message({
                message: '编辑成功啦~',
                type: 'success'
            });
        }else{
            this.$message.error('请输入必填信息');
            return false;
        }

    },
    // 编辑中的取消
    compileCancel(){
        this.innerVisible = false
    },

    // 刷新
    refresh(){
        // console.log('刷新');
        this.accessoriesData=[]
        setTimeout(()=>{
            // 获取车辆配件信息数据
            getAccessoriesData().then((res) =>{
              this.accessoriesData=res.data
            })
        })
        this.currentPage=1
        this.num=3
    },

  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    // 获取车辆配件信息数据
    getAccessoriesData().then((res) =>{
      this.accessoriesData=res.data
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
<style lang="scss">
/*@import url(); 引入公共css类*/
// 下拉菜单
.accessoriesBox{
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
                  .textarea{
                      width: 730px;
                      height: 130px;
                      padding:8px;
                      resize: none;
                      outline: #409EFF;
                      border: 1px solid #ccc;
                      border-radius: 5px;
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
  // 查看弹窗
  .showAll_dialog,.showAll_dialog2 {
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
      background:#0db3a6;
      }
      .el-dialog__title {
      color: aliceblue;
      }
      // 填写信息
      .main {
          height: calc(100vh - 55px - 65px);
          overflow: hidden;
          padding:5px 20px;
          .content {
              height: 100%;
              overflow: auto;
              .demo-ruleForm {
                  .inp {
                      width: 300px;
                      height: 30px;
                  }
                  .textarea{
                      width: 350px;
                      height: 130px;
                      padding:8px;
                      resize: none;
                      outline: #409EFF;
                      border: 1px solid #ccc;
                      border-radius: 5px;
                  }
              }
          }
      }
      // 提交
      .footer {
          border-top: 1px dashed #ccc;
          height: 65px;
          display: flex;
          align-items: center;
          padding: 0px 20px;
          justify-content: start;
          button{
              outline: none;
              width: 120px;
              height: 32px;
              display: flex;
              justify-content: center;
              align-items: center;
              border-radius: 3px;
              cursor: pointer;
          }
          .submit {
              color: #fff;
              background-color: #0db3a6;
              border: none;
          }
          .compileCancel{
              background-color:#fff;
              border: 1px solid #ccc;
          }
      }

  }
  // 查看
  .showAll_dialog2{
      // 查看 tit
      .tit{
          padding:15px;
          padding-left:5px;
          border-bottom: 1px solid #ccc;
          margin-bottom:20px;
          font-size: 15px;
          i{
              margin-left:30px;
              padding-right:5px;
              color: #0db3a6;
          }
          .content{
              margin-top:15px;
          }
      }
      .con{
          margin-top:15px;
          span{
              color:#91a1b7;
              margin-right:15px;
          }
      }
  }
}

</style>