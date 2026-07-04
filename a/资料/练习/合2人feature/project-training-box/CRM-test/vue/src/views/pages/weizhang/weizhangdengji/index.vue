<template>
  <div class="box">
    <div class="body-content" style="left: 280px">
      <div class="fx-form-view">
        <div class="form-head">
          <div class="fx-form-navigation">
            <div class="left-menu">
              <div class="menu-select">
                <i class="x-icon iconfont-fx-pc icon-submit"></i>
                <div class="menu-name">
                  <span class="item-label" title="直接提交数据">
                    直接提交数据
                  </span>
                </div>
              </div>
            </div>
            <div class="right-menu"></div>
          </div>
        </div>
        <div class="form-content">
          <div class="fx-auth-form">
            <div class="fx-form form-modal has-footer">
              <input
                style="
                  position: absolute;
                  visibility: hidden;
                  width: 0px;
                  height: 0px;
                  padding: 0px;
                  border: 0px;
                "
              />
              <div class="widget-wrapper">
                <div class="widget-list">
                  <el-form
                    :model="ruleForm"
                    :rules="rules"
                    ref="ruleForm"
                    label-width="100px"
                    class="demo-ruleForm"
                  >
                    <el-form-item label="违章日期" prop="violationTime">
                      <el-date-picker
                        type="datetime"
                        placeholder="选择日期"
                        v-model="ruleForm.violationTime"
                        :picker-options="pickerOptions"
                        style="width: 100%"
                      ></el-date-picker>
                    </el-form-item>
                    <el-form-item label="车牌号码" prop="violationCarNum">
                      <el-select
                        v-model="ruleForm.violationCarNum"
                        placeholder="请选择车牌号码"
                      >
                        <el-option
                          :value="item.value"
                          v-for="item in carNumData"
                          :key="item.id"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                    <el-form-item label="所属车队" prop="violationFleet">
                      <el-select
                        v-model="ruleForm.violationFleet"
                        placeholder="请选择所属车队"
                      >
                        <el-option
                          :value="item.value"
                          v-for="item in fleetData"
                          :key="item.id"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                    <el-form-item label="违章人" prop="violationName">
                      <el-select
                        v-model="ruleForm.violationName"
                        placeholder="请选择违章人"
                      >
                        <el-option
                          :value="item.value"
                          v-for="item in driverData"
                          :key="item.id"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                    <el-form-item label="违章项目" prop="violationProject">
                      <el-select
                        v-model="ruleForm.violationProject"
                        placeholder="请选择违章项目"
                      >
                        <el-option value="超速"></el-option>
                        <el-option value="超载"></el-option>
                        <el-option value="闯红灯"></el-option>
                      </el-select>
                    </el-form-item>
                    <el-form-item label="违章地点" prop="violationPlace">
                      <el-input
                        v-model="ruleForm.violationPlace"
                        placeholder="请填写违章地址"
                      ></el-input>
                    </el-form-item>
                    <el-form-item label="罚款" prop="violationFine">
                      <el-input
                        v-model="ruleForm.violationFine"
                        placeholder="请勿带单位"
                      ></el-input>
                    </el-form-item>
                    <el-form-item label="扣分" prop="violationPoint">
                      <el-input
                        v-model="ruleForm.violationPoint"
                        placeholder="请勿带单位"
                      ></el-input>
                    </el-form-item>
                  </el-form>
                </div>
                <div class="widget-list"></div>
              </div>
              <div class="form-footer">
                <div class="fx-form-button form-button">
                  <button
                    class="x-button size-normal style-primary button op-forward"
                    @click="submitForm('ruleForm')"
                  >
                    <span>提交</span>
                  </button>
                </div>
              </div>
              <input
                style="
                  position: absolute;
                  visibility: hidden;
                  width: 0px;
                  height: 0px;
                  padding: 0px;
                  border: 0px;
                "
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  addViolation,
  getCarNumData,
  getDriverData,
  getFleetData,
} from '@/api/chen-api';

export default {
  // import引入的组件需要注入到对象中才能使用
  components: {},
  data() {
    // 这里存放数据
    return {
      ruleForm: {
        violationName: '',
        violationProject: '',
        violationTime: '',
        violationPlace: '',
        violationFleet: '',
        violationFine: '',
        violationPoint: '',
        violationCarNum: '',
      },
      rules: {
        violationCarNum: [
          { required: true, message: '请选择车牌号码', trigger: 'change' },
        ],
        violationFleet: [
          { required: true, message: '请选择所属车队', trigger: 'change' },
        ],
        violationProject: [
          { required: true, message: '请选择违章项目', trigger: 'change' },
        ],
        violationName: [
          { required: true, message: '请选择违章人', trigger: 'change' },
        ],
        violationTime: [
          {
            type: 'date',
            required: true,
            message: '请选择日期',
            trigger: 'change',
          },
        ],
        violationPlace: [
          { required: true, message: '请填写违章地址', trigger: 'change' },
        ],
        violationPoint: [
          { required: true, message: '请填写违章扣分', trigger: 'blur' },
        ],
        violationFine: [
          { required: true, message: '请填写违章罚款', trigger: 'blur' },
        ],
      },
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now() - 8.64e7;
        },
      },
      carNumData: [],
      driverData: [],
      fleetData: [],
    };
  },
  computed: {},
  watch: {},
  methods: {
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          console.log({ ...this.ruleForm });
          addViolation({ ...this.ruleForm }).then((res) => {
            this.ruleForm = {
              violationName: '',
              violationProject: '',
              violationTime: '',
              violationPlace: '',
              violationFleet: '',
              violationFine: '',
              violationPoint: '',
              violationCarNum: '',
            };
            this.$refs.ruleForm.resetFields();
          });
        } else {
          console.log('error submit!!');
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    getCarNumData().then((res) => {
      this.carNumData = res.map((item) => {
        return { value: item.carNum };
      });
    });
    getDriverData().then((res) => {
      this.driverData = res.map((item) => {
        return { value: item.driverName };
      });
    });
    getFleetData().then((res) => {
      this.fleetData = res.map((item) => {
        return { value: item.carName };
      });
    });
  },
  beforeCreate() {}, // 生命周期 - 创建之前
  beforeMount() {}, // 生命周期 - 挂载之前
  beforeUpdate() {}, // 生命周期 - 更新之前
  updated() {}, // 生命周期 - 更新之后
  beforeDestroy() {}, // 生命周期 - 销毁之前
  destroyed() {}, // 生命周期 - 销毁完成
  activated() {}, // 如果页面有keep-alive缓存功能，这个函数会触发
};
</script>
<style scoped>
/*@import url(); 引入公共css类*/
</style>
