<template>
<div class='box'>
    <div class="hanTableHeaderDiv">
      <h2>管理员信息：</h2>
    </div>
      <div class="shaixuan">
        <div>
            用户名称：<el-input class="hanshixuaninputUser"  suffix-icon="el-icon-edit" placeholder="请输入操作用户" v-model="name" clearable></el-input>
           手机号码： <el-input class="hanshixuaninputUser" suffix-icon="el-icon-edit" placeholder="请输入操作用户手机号" v-model="phone" clearable></el-input>
         
        </div>
        <div>
          <el-button @click="chaxun" type="primary">查询</el-button>
        <el-button @click="adduserobj" type="success">添加</el-button>
        </div>
    </div>
     <el-table
    :data="tableData.slice((yeshuNum-1)*meiyetiao,yeshuNum*meiyetiao)"
    :border='true'
    :stripe='true'
    header-row-class-name='tableHeaderHan'
    :highlight-current-row='true'
    style="width: 100%"
    min-height="200"
    @selection-change="handleSelectionChange">
    <el-table-column
      fixed
      prop="username"
      label="用户名"
      align="center"
      width="170">
    </el-table-column>
    <el-table-column
      prop="type"
      label="管理员"
      align="center"
      width="150">
       <template slot-scope="scope">
           <span>{{scope.row.type===1?'超级管理员':'管理员'}}</span>
       </template>
    </el-table-column>
    <el-table-column
      prop="email"
      label="email"
      align="center"
      width="240">
    </el-table-column>
    <el-table-column
      prop="summary"
      label="公司地址"
      align="center"
      width="300">
    </el-table-column>
    <el-table-column
      prop="idCard"
      label="所在地"
      align="center"
      width="146">
    </el-table-column>
    <el-table-column
      prop="phoneNum"
      label="手机号"
      align="center"
      width="200">
    </el-table-column>
    <el-table-column
      prop="createDate"
      label="创建时间"
      align="center"
      width="250">
        <template slot-scope="scope">
           <span>{{setTime(new Date(scope.row.createDate))}}</span>
       </template>
    </el-table-column>
    <el-table-column
      prop="createDate"
      label="操作"
      align="center"
      width="250">
        <template slot-scope="scope">
           <!-- <span>{{setTime(new Date(scope.row.createDate))}}</span> -->
            <el-button @click="setDataObj(scope.row)" size="small" type="warning" plain>修改</el-button>
            <el-button @click="delDataObj(scope.row)" size="small" type="danger" plain>删除</el-button>

       </template>
    </el-table-column>
  </el-table>
   <div  v-if="tableData.length>10"  class="fenyeqi">
         <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page="currentPage"
            :page-sizes="[10, 50, 100,200]"
            :page-size="meiyetiao"
            layout="total, sizes, prev, pager, next, jumper"
            :total="tableData.length">
    </el-pagination>
  </div>
  <AlertAddUser></AlertAddUser>
  <AlertxiugaiUser></AlertxiugaiUser>
</div>
</template>

<script>
import AlertxiugaiUser from './alert-xiugai-user.vue'
import AlertAddUser from './alert-add-user.vue'
import {getAllUserData,addAdminUser,gethansousuouserdata,deluserHanobjfu} from '../../../../api/han-api'
export default {
//import引入的组件需要注入到对象中才能使用
components: {AlertAddUser,AlertxiugaiUser},
 data() {
      var usernamezi = (rule, value, callback) => {
        if (value === '') {
          callback(new Error('用户名不能为空'));
        }else if(value.length<5){
          callback(new Error('用户名最少5位'));
        }  else {
          callback();
        }
      };
      var checkPhonezi = (rule, value, callback) => {
        if (!value) {
          return callback(new Error('手机号不能为空'));
        }
        setTimeout(() => {
          if (!Number.isInteger(value)) {
            callback(new Error('请输入正确手机号'));
          } else {
            if (value < 11) {
              callback(new Error('请输入正确手机号'));
            } else {
              callback();
            }
          }
        }, 1000);
      };
      var validateemailzi = (rule, value, callback) => {
        if (value === '') {
          callback(new Error('请填写邮箱'));
        } else {
          callback();
        }
      };
      return {
        centerDialogVisible:false,
        dialogFormVisible: false,
        tableData:[],
         currentPage: 1,
        meiyetiao:10, //每页多少条
        yeshuNum:1, //  第几页
        name:'',
        phone:'',
        ruleForm: {
          phone: '',
          username:'',
          email:'',
          dizhi:'',
          createTime:'',
          updateTime:'',
          id:''
        },
        rules: {
          username: [
            { validator: usernamezi, trigger: 'blur' }
          ],
          phone: [
            { validator: checkPhonezi, trigger: 'blur' }
          ],
          email: [
            { validator: validateemailzi, trigger: 'blur' }
          ]
        },
      }
      
},
computed: {},
watch: {},
methods: {
    open(data) {
        this.$confirm('此操作将删除该管理员, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          deluserHanobjfu({
            username:data.username,
            id:data.id
          }).then(res=>{
            this.tableData=res.data.filter(item=>item.username!=='admin')
          })
          this.$message({
            type: 'success',
            message: '删除成功!'
          });
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          });          
        });
      },
  adduserobj(){
    this.dialogFormVisible=true
  },
  chaxun(){
    gethansousuouserdata({
      name:this.name,
      phone:this.phone
    }).then(res=>{
      this.tableData=res.data.filter(item=>item.username!=='admin')
    })
  },
   handleSizeChange(val) {
    this.meiyetiao= +val
    console.log(`每页 ${val} 条`);
  },
  handleCurrentChange(val) {
    this.yeshuNum=val
    console.log(`当前页: ${val}`);
  },
  setDataObj(data){
    this.centerDialogVisible=true
    this.ruleForm={
          phone:+data.phoneNum,
          username:data.username,
          email:data.email,
          dizhi:data.summary,
          id:data.id,
          createTime:this.setTime(new Date( data.createDate)),
          updateTime:this.setTime(new Date( data.updateDate)) 
        }
  },
  delDataObj(data){
    this.open(data)
  },
   toggleSelection(rows) {
        if (rows) {
          rows.forEach(row => {
            this.$refs.multipleTable.toggleRowSelection(row);
          });
        } else {
          this.$refs.multipleTable.clearSelection();
        }
      },
      handleSelectionChange(val) {
        this.multipleSelection = val;
      },
    
    setTime(date){
        if(date){
            let year=date.getFullYear()
            let month=date.getMonth()+1
            let day=date.getDate()
            let hour=date.getHours()
            let minute=date.getMinutes()
            let second=date.getSeconds()
            let res=year+'-'+month+'-'+day+' '+hour+':'+minute+':'+second
            return res
        }
    }
    // 添加管理员
    // addAdminUser(){
    //     addSuperAdmin({
    //         username:'hanshilong',
    //         password:'123456',
    //         type:'2',
    //     })
    // },

},
//生命周期 - 创建完成（可以访问当前this实例）
created() {
    this.setTime()
   getAllUserData().then(res=>{
       this.tableData=res.data.filter(item=>item.username!=='admin')
   })
},
//生命周期 - 挂载完成（可以访问DOM元素）
mounted() {

},
beforeCreate() {}, //生命周期 - 创建之前
beforeMount() {}, //生命周期 - 挂载之前
beforeUpdate() {}, //生命周期 - 更新之前
updated() {}, //生命周期 - 更新之后
beforeDestroy() {}, //生命周期 - 销毁之前
destroyed() {}, //生命周期 - 销毁完成
activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style scoped>
/*@import url(); 引入公共css类*/
    .box{
        width: 100%;
        height: 100%;
        padding: 20px;
    }
    .shaixuan{
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0px 20px;
        margin: 20px 0px;
    }
        .fenyeqi{
        text-align: right;
    }
</style>
<style>
    .tableHeaderHan th{
      background-color: #eaeaea !important;
     
    }
     .tableHeaderHan th div{
        text-align: center;
     }
      .hanshixuaninputUser{
        width: 400px;
        margin-right: 35px;
        margin-top: 10px;
    }   
</style>
