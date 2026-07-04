<template>
<div class='box'>
    <div class="hanTableHeaderDiv">
      <h2>管理员操作信息：</h2>
    </div>
        <div class="shaixuan">
        <div>
            用户名称：<el-input class="hanshixuaninput"  suffix-icon="el-icon-edit" placeholder="请输入操作用户" v-model="name" clearable></el-input>
           手机号码： <el-input class="hanshixuaninput" suffix-icon="el-icon-edit" placeholder="请输入操作用户手机号" v-model="phone" clearable></el-input>
            操作数据：<el-input class="hanshixuaninput" suffix-icon="el-icon-edit" placeholder="请输入操作数据" v-model="entityname" clearable></el-input>
            操作类型：<el-input class="hanshixuaninput" suffix-icon="el-icon-edit" placeholder="请输入操作类型" v-model="type" clearable></el-input>
            开始时间： <el-input type="datetime-local" class="hanshixuaninput"  v-model="startTime" clearable></el-input>
            结束时间：<el-input type="datetime-local" class="hanshixuaninput"  v-model="endTime" clearable></el-input>
        </div>
        <el-button @click="chaxun" type="primary">查询</el-button>
    </div>
     <el-table
    :data="tableData.slice((yeshuNum-1)*meiyetiao,yeshuNum*meiyetiao)"
    :border='true'
    :stripe='true'
    header-row-class-name='tableHeaderHan'
    :highlight-current-row='true'
    style="width: 100%"
    min-height="400">
    <el-table-column
      fixed
      prop="username"
      label="用户名"
      align="center"
      width="150">
    </el-table-column>
    <el-table-column
      prop="userphone"
      label="操作员联系方式"
      align="center"
      width="150">
    </el-table-column>
    <el-table-column
      prop="starttime"
      label="操作时间"
      align="center"
      width="240">
        <template slot-scope="scope">
            <span >{{setTime(new Date(scope.row.starttime))}}</span>
       </template>
    </el-table-column>
    <el-table-column
      prop="operationtype"
      label="操作类型"
      align="center"
      width="150">
    </el-table-column>
    <el-table-column
      prop="entityname"
      label="操作数据"
      align="center"
      width="150">
    </el-table-column>
        <el-table-column
      prop="operationid"
      label="被操作数据id"
      align="center"
      width="150">
    </el-table-column>
    <el-table-column
      prop="text"
      label="备注"
      align="center"
      :show-overflow-tooltip=true
      width="250">
    </el-table-column>
    <el-table-column
      prop="createDate"
      label="操作"
      align="center"
      width="150">
        <template slot-scope="scope">
           <!-- <span>{{setTime(new Date(scope.row.createDate))}}</span> -->
            <el-button @click="seeDataObj(scope.row)" size="small" type="warning" plain>查看</el-button>
       </template>
    </el-table-column>
  </el-table>
  <div v-if="tableData.length>10" class="fenyeqi">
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
  <AlertHan></AlertHan>
</div>
</template>

<script>
import AlertHan from '../alert/alerthan.vue'
import {gethanOperationLog,gethansousuoOperationlog} from '../../../../api/han-api'
export default {
//import引入的组件需要注入到对象中才能使用
components: {AlertHan},
data() {
//这里存放数据
return {
  centerDialogVisible:false,
    tableData:[],
    currentPage: 1,
    meiyetiao:10,
    yeshuNum:1,
    name:'',
    phone:'',
    entityname:'',
    type:'',
    startTime:'',
    endTime:'',
    alertData:{}
};
},
computed: {},
watch: {},
methods: {
  chaxun(){
    gethansousuoOperationlog({
        name:this.name,
        phone:this.phone,
        entityname:this.entityname,
        type:this.type,
        startTime:this.startTime,
        endTime:this.endTime
    }).then(res=>{
      this.tableData=res.data
    })
  },
    seeDataObj(data){
      console.log(data);
      this.centerDialogVisible=true
        this.alertData=data
    },
     handleSizeChange(val) {
        this.meiyetiao= +val
        console.log(`每页 ${val} 条`);
      },
      handleCurrentChange(val) {
        this.yeshuNum=val
        console.log(`当前页: ${val}`);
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
},
//生命周期 - 创建完成（可以访问当前this实例）
created() {
    gethanOperationLog().then(res=>{
      console.log(res,'177行');
        this.tableData=res.data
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
    .fenyeqi{
        text-align: right;
    }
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
</style>
<style>
    .tableHeaderHan th{
      background-color: #eaeaea !important;
     
    }
     .tableHeaderHan th div{
        text-align: center;
     }
    .hanshixuaninput{
        width: 25.5%;
        margin-right: 15px;
        margin-top: 10px;
    }   
    .tableHeaderHan th{
      background-color: #eaeaea !important;
     
    }
     .tableHeaderHan th div{
        text-align: center;
     }
</style>


