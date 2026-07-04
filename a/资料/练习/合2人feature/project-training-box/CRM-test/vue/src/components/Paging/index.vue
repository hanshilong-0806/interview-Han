<!--
 * @Author: gsp0113 752028255@qq.com
 * @Date: 2022-05-05 19:18:32
 * @LastEditors: 陈苏闽 453690558@qq.com
 * @LastEditTime: 2022-06-15 14:35:45
 * @FilePath: \gsp\Four_team\backstage\src\components\paging\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="paging">
    <!-- Dom内容 -->
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :page-sizes="[4, 8, 12]"
      :page-size="pageSize"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      :current-page="currentPage4"
    ></el-pagination>
  </div>
</template>
<script>
// import a from './a'; // 引入组件
export default {
  name: '',
  props: ['total', 'pageSize', 'currentPage4'], // yema当前页码,pageCount:总页数
  // 挂载全局组件
  components: {},
  data() {
    return {
      msg: '测试',
    };
  },
  computed: {
    count: {
      get() {
        return Math.ceil(this.total.length / this.pageSize);
      },
    },
  },
  // 生命周期 - 创建完成（访问当前this实例）
  created() {},
  // 生命周期 - 挂载完成（访问DOM元素）
  mounted() {},
  // Vue方法定义
  methods: {
    handleCurrentChange(val) {
      // console.log(val);
      // 当前页
      this.$emit('handleCurrentChange', val);
    },
    handleSizeChange(val) {
      // console.log(val)
      // this.pageSize = val
      // console.log(this.pageSize)
      // 每页显示多少条
      this.$emit('handleSizeChange', val);
    },
  },
  // eslint-disable-next-line no-dupe-keys
  mounted() {
    console.log(this.currentPage4);
  },
};
</script>
<style scoped>
/* @import url(''); 引入css类 */
.paging {
  /* width: 100%; */
  height: 50px;
  /* display: flex; */
  /* align-items: center; */
  /* margin-top: 10px; */
  /* justify-content: space-around; */
  position: relative;
  left: 0;
  bottom: 0px;
}
</style>
