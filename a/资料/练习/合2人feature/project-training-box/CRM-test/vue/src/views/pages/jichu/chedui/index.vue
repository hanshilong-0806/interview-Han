<template>
  <!-- 车队信息 -->
  <div class="motorcadeBox">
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
                <el-dropdown-item icon="el-icon-s-order" @click.native="tab1">
                直接提交数据
                </el-dropdown-item>
                <el-dropdown-item icon="el-icon-s-order" @click.native="tab2">
                管理全部数据
                </el-dropdown-item>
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
                        <!-- 车队编号 -->
                        <el-form-item label="车队编号" prop="carNum">
                            <el-input
                                class="inp"
                                v-model="ruleForm.carNum"
                                placeholder="请输入车队编号"
                            ></el-input>
                        </el-form-item>
                        <!-- 车队名称 -->
                        <el-form-item label="车队名称" prop="carName">
                            <el-input
                                class="inp"
                                v-model="ruleForm.carName"
                                placeholder="请输入车队名称"
                            ></el-input>
                        </el-form-item>
                        <!-- 提交人 -->
                        <el-form-item label="提交人" prop="submitPerson">
                            <el-input
                                class="inp"
                                v-model="ruleForm.submitPerson"
                                placeholder="请输入提交人姓名"
                            ></el-input>
                        </el-form-item>
                    </el-form>
                </div>
            </div>
            <!-- 提交 -->
            <div class="footer">
                <button class="submit" @click="submit(ruleForm)">提交</button>
            </div>
            
        </div>


        <!-- 管理全部数据 -->
        <div class="tableDiv" v-if="tab==='管理全部数据'">
            
            <!-- 表格 -->
            <div class="main">

                <!-- 操作行 -->
                <div class="operateDiv">
                    <!-- 左边 -->
                    <div class="left">
                        <div class="add" @click="addAlert()">
                            <i class="el-icon-plus"></i>
                            <button>添加</button>
                        </div>
                        <div class="del" @click="delAll(multipleSelection)">
                            <i class="el-icon-delete"></i>
                            <span>删除</span>
                        </div>
                    </div>
                    
                    <!-- 右边 -->
                    <div class="right">
                        <!-- 筛选 -->
                        <el-tooltip
                            class="item"
                            effect="dark"
                            content="筛选条件"
                            placement="bottom"
                            v-loading="false"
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
                    :data="motorcadeData.slice((currentPage-1)*num,num*currentPage)"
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
                    label="车队编号"
                    align="center"
                    sortable
                    show-overflow-tooltip
                    min-width="105px"
                    >
                    <template slot-scope="scope">{{ scope.row.carNum }}</template>
                    </el-table-column>
                    <el-table-column
                    prop="carName"
                    label="车队名称"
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
                :total="motorcadeData.length"
                ></el-pagination>
            </div>

            <!-- 添加弹窗 -->
            <el-dialog
                title="添加车队信息"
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
                            :rules="rules"
                            ref="ruleForm"
                            label-width="100px"
                            class="demo-ruleForm"
                            :label-position="labelPosition"
                        >
                            <!-- 车队编号 -->
                            <el-form-item label="车队编号" prop="carNum">
                                <el-input
                                    class="inp"
                                    v-model="ruleForm.carNum"
                                    placeholder="请输入车队编号"
                                ></el-input>
                            </el-form-item>
                            <!-- 车队名称 -->
                            <el-form-item label="车队名称" prop="carName">
                                <el-input
                                    class="inp"
                                    v-model="ruleForm.carName"
                                    placeholder="请输入车队名称"
                                ></el-input>
                            </el-form-item>
                            <!-- 提交人 -->
                            <el-form-item label="提交人" prop="submitPerson">
                                <el-input
                                    class="inp"
                                    v-model="ruleForm.submitPerson"
                                    placeholder="请输入提交人姓名"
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
      
            <!-- 点击table出弹窗 -->
            <div class="showAll_dialog2">

                <!-- ----- 查看 ----- -->
                <el-dialog title="车队信息" :visible.sync="outerVisible" top="0">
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
                                <!-- 车队编号 -->
                                <div>
                                    <div class="tit">
                                        <p>车队编号</p>
                                        <p class="content">{{compileData.carNum}}</p>
                                    </div>
                                </div>
                                <!-- 车队名称 -->
                                <div>
                                    <div class="tit">
                                        <p>车队名称</p>
                                        <p class="content">{{compileData.carName}}</p>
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
                    <!-- 提交 -->
                    <div class="footer">
                        <button class="submit" @click="submit(ruleForm)">提交</button>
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
                            <!-- 车队编号 -->
                            <el-form-item label="车队编号" prop="carNum">
                                <el-input
                                    class="inp"
                                    v-model="compileData.carNum"
                                    placeholder="请输入车队编号"
                                ></el-input>
                            </el-form-item>
                            <!-- 车队名称 -->
                            <el-form-item label="车队名称" prop="carName">
                                <el-input
                                    class="inp"
                                    v-model="compileData.carName"
                                    placeholder="请输入车队名称"
                                ></el-input>
                            </el-form-item>
                            <!-- 提交人 -->
                            <el-form-item label="提交人" prop="submitPerson">
                                <el-input
                                    class="inp"
                                    v-model="compileData.submitPerson"
                                    placeholder="请输入提交人姓名"
                                ></el-input>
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
  </div>
</template>

<script>
import { getMotorcadeData , addMotorcadeData , motorcadeDelAll , compileMotorcadeData } from '../../../../api/jun-api'

export default {
  //import引入的组件需要注入到对象中才能使用
  components: {},
  data() {
    //这里存放数据
    return {
        // 车队数据
        motorcadeData:[],

        tab:'直接提交数据',//tab切换 直接提交数据 管理全部数据

        // 直接提交数据 !!!
        labelPosition:'top', //表单的对齐方式

        ruleForm: {
            carNum:'',//车队编号
            carName:'',//车队名称
            submitPerson:'',//提交人
        },

        rules: {
            // 车队名称
            carName: [
                { required: true, message: '请输入车队名称', trigger: 'blur' },
            ],
            // 提交人
            submitPerson: [
                { required: true, message: '请输入提交人姓名', trigger: 'blur' },
            ],
        },
        
        // 管理全部数据 !!!
        currentPage: 1, // 当前页码
        num: 3, // 每页条数
        multipleSelection: [], //表格批量删除

        // 添加弹窗 开关
        dialogVisible: false,

        // 查看 编辑 当前行数据
        compileData:"",

        // 嵌套对话框
        outerVisible: false,
        innerVisible: false,

    };
  },
  computed: {},
  watch: {},
  methods: {
    // 切换
    tab1(){
        this.tab='直接提交数据'
    },
    tab2(){
        this.tab='管理全部数据'
        this.ruleForm.carNum=""
        this.ruleForm.carName=""
        this.ruleForm.submitPerson=""
    },
    // 管理全部数据
    // 表格 全选反选 批量删除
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

    // 直接提交数据 添加
    submit(ruleForm) {
        console.log(ruleForm);
        if(ruleForm.carName!=="" && ruleForm.submitPerson!==""){
            addMotorcadeData({
                carNum:ruleForm.carNum,
                carName:ruleForm.carName,
                submitPerson:ruleForm.submitPerson
            }).then((res)=>{
                // 清空输入框
                ruleForm.carNum=""
                ruleForm.carName=""
                ruleForm.submitPerson=""
                // 获取车队信息数据
                getMotorcadeData().then((res) =>{
                    this.motorcadeData=res.data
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
            motorcadeDelAll({ motorcadeId: val }).then((res) => {
                // 获取车队信息数据
                getMotorcadeData().then((res) =>{
                    this.motorcadeData=res.data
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
        this.ruleForm.carNum=""
        this.ruleForm.carName=""
        this.ruleForm.submitPerson=""
        this.dialogVisible=false;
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
        // console.log(data,"----编辑");
        if(data.carName!=="" && data.submitPerson!==""){
            compileMotorcadeData({
                motorcadeId:data.motorcadeId,
                carNum:data.carNum,
                carName:data.carName,
                submitPerson:data.submitPerson
            }).then((res)=>{
                // 获取车队信息数据
                getMotorcadeData().then((res) =>{
                    this.motorcadeData=res.data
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
        this.motorcadeData=[]
        setTimeout(()=>{
            // 获取车队信息数据
            getMotorcadeData().then((res) =>{
                this.motorcadeData=res.data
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
    // 获取车队信息数据
    getMotorcadeData().then((res) =>{
        this.motorcadeData=res.data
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
.motorcadeBox{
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
            justify-content:flex-start;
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


    // 管理全部数据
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
                    // 添加
                    .add{
                        width: 95px;
                        height: 30px;
                        background-color: #0db3a6;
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
                        button {
                        color: #fff;
                        background-color: #0db3a6;
                        outline: none;
                        border: none;
                        cursor: pointer;
                        }
                    }
                    .del{
                        margin-right:20px;
                    }
                }

                
                // 右边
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

        // 添加,查看弹窗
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
                height: calc(100vh - 50px - 60px);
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
                justify-content:flex-start;
                padding: 0px 20px;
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
    // 编辑
    .inside_delog .el-dialog__body{
		padding: 30px 20px;
	}
	.inside_delog .el-dialog__header{
		height:55px
	}
    
}

</style>