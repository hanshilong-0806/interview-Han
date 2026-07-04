<template>
<div class='box'>
    <div class="shaixuan">
        <el-input class="nianjianinputhan" type="date" v-model="startTime" placeholder="请选择日期"></el-input>
        <el-input class="nianjianinputhan" type="date" v-model="endTime" placeholder="请选择日期"></el-input>
        <el-select class="nianjianinputhan" v-model="carNum" placeholder="请选择车牌号码">
            <el-option  v-for="item in carNumList" :label="item"   :key="item" :value="item"></el-option>
        </el-select>
        <el-select class="nianjianinputhan" v-model="jingshouren"  placeholder="请选择经手人">
            <el-option v-for="item in jignshourenList" :label="item" :key="item" :value="item"></el-option>
        </el-select>
        <el-select class="nianjianinputhanshi" v-model="baodanhao"  placeholder="请选择保单号">
            <el-option v-for="item in baodanhaoList" :label="item" :key="item" :value="item"></el-option>
        </el-select>
        <el-button @click="shaixuanfun" type="primary">筛选</el-button>
    </div>
    <div class="top">
        <h1>车辆年检记录</h1>
            <div class="">
                <el-tooltip class="item" effect="dark" content="刷新" placement="top-start">
                    <i  @click="shuaxin" class="el-icon-refresh hanshixuni"></i>
                </el-tooltip>
                <el-tooltip class="item" effect="dark" :content="shunxu" placement="top-start">
                    <i @click="paixu" class="el-icon-sort hanshixuni"></i>
                </el-tooltip>
            </div>
    </div>
    <el-table
        :data="tableData.slice((yeshuNum-1)*meiyetiao,yeshuNum*meiyetiao)"
        style="width: 100%">
        <el-table-column
                prop="canbaotime"
                label="参保日期"
                width="150">
        </el-table-column>
        <el-table-column
                prop="carNum"
                label="车牌号码"
                width="150">
        </el-table-column>
        <el-table-column
                prop="bumen"
                label="车辆所属部门"
                width="150">
        </el-table-column>
        <el-table-column
                prop="baodanhao"
                label="保单号"
                width="150">
        </el-table-column>
        <el-table-column
                prop="baoxiangongsi"
                label="保险公司"
                width="150">
        </el-table-column>
        <el-table-column label="参保明细">
            <el-table-column
                prop="jiaoqiangxian"
                label="交强险"
                width="120">
            </el-table-column>
            <el-table-column
                prop="sunshixian"
                label="机动车辆损失险"
                width="120">
            </el-table-column>
            <el-table-column
                prop="bolixian"
                label="玻璃单独破碎险"
                width="120">
            </el-table-column>
        </el-table-column>
        <el-table-column
                prop="getfeiyong"
                label="保险金额"
                width="150">
        </el-table-column>
        <el-table-column
                prop="jingshouren"
                label="经手人"
                width="150">
        </el-table-column>
        <el-table-column
                prop="daoqiTime"
                label="到期日期"
                width="150">
        </el-table-column>
        <el-table-column
                prop="submissionTime"
                label="提交时间"
                width="150">
        </el-table-column>
        <el-table-column
                prop="contentText"
                label="备注"
                width="150">
            <template slot-scope="scope">
                  <el-image 
                    style="width: 100px; height: 100px"
                    :src="JSON.parse(scope.row.contentText)[0]" 
                    :preview-src-list="JSON.parse(scope.row.contentText)">
                 </el-image>
            </template>
        </el-table-column>
    </el-table>
       <div v-if="tableData.length>10"  class="fenyeqi">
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
</div>
</template>

<script>
import {setBaoXianHan,gethansousuobaoxian} from '../../../../api/han-api'
export default {
//import引入的组件需要注入到对象中才能使用
components: {},
  data() {
      return {
        shunxu:'时间-正序',
        tableData: [],
        carNumList:[''],
        jignshourenList:[''],
        baodanhaoList:[''],
        startTime:'',
        endTime:'',
        carNum:'',
        jingshouren:'',
        baodanhao:'',
        meiyetiao:10, //每页多少条
        yeshuNum:1, //  第几页
         currentPage: 1,//开始第几页
      }
},
computed: {},
watch: {},
methods: {
    handleSizeChange(val) {
        this.meiyetiao= +val
        console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
        this.yeshuNum=val
        console.log(`当前页: ${val}`);
    },
    shaixuanfun(){
        gethansousuobaoxian({
            startTime:this.startTime,
            endTime:this.endTime,
            carNum:this.carNum,
            jingshouren:this.jingshouren,
            baodanhao:this.baodanhao
        }).then(res=>{
            this.tableData=res.data
        })
    },
    paixu(){
        if(this.shunxu==='时间-正序'){
            this.shunxu='时间-倒序'
               this.tableData=this.tableData.sort((a,b)=>{
               return new Date(a.canbaotime).getTime() - new Date(b.canbaotime).getTime()
            })
        }else{
            this.shunxu='时间-正序'
               this.tableData=this.tableData.sort((a,b)=>{
               return new Date(b.canbaotime).getTime() - new Date(a.canbaotime).getTime()
            })
        }

    },
    shuaxin(){
        this.startTime='',
        this.endTime='',
        this.tableData=[]
        setTimeout(()=>{
                setBaoXianHan().then(res=>{
                    this.tableData=res.data
                     res.data.forEach(item=>{
                    if(!this.carNumList.find(items=>items===item.carNum)){
                        this.carNumList.push(item.carNum)
                    }
                    if(!this.jignshourenList.find(items=>items===item.jingshouren)){
                        this.jignshourenList.push(item.jingshouren)
                    }
                    if(!this.baodanhaoList.find(items=>items===item.baodanhao)){
     
                        this.baodanhaoList.push(item.baodanhao)
                    }

        })
    })
        },1000)
    }
},
//生命周期 - 创建完成（可以访问当前this实例）
created() {
    setBaoXianHan().then(res=>{
        this.tableData=res.data
        res.data.forEach(item=>{
            if(!this.carNumList.find(items=>items===item.carNum)){
                this.carNumList.push(item.carNum)
            }
            if(!this.jignshourenList.find(items=>items===item.jingshouren)){
                this.jignshourenList.push(item.jingshouren)
            }
            if(!this.baodanhaoList.find(items=>items===item.baodanhao)){

                this.baodanhaoList.push(item.baodanhao)
            }
    
        })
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
    padding: 0px 20px;
}
    .shaixuan{
        margin: 20px 0px;
        display: flex;
        padding: 0px 10px;
    }
    .top{
        margin-bottom: 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;

    }
    .hanshixuni{
        margin-left: 20px;
        color: #67c23a;
        font-size: 20px;
    }
    .fenyeqi{
        text-align: right;
    }
</style>
<style>
.nianjianinputhan{
    width: 20%;
    margin-right: 20px;
}
.nianjianinputhanshi{
    width: 20%;
    margin-right: 80px;
}
</style>