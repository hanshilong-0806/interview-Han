<!--
 * @Author: 陈苏闽 453690558@qq.com
 * @Date: 2022-06-09 16:40:55
 * @LastEditors: 陈苏闽 453690558@qq.com
 * @LastEditTime: 2022-06-10 16:02:06
 * @FilePath: \long\vue\src\components\Select\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="x-popup-container" style="height: 0px; position: relative">
    <div
      class="x-popup x-dropdown x-dropdown-content"
      :style="`position: absolute; transform: matrix(1, 0, 0, 1, ${selectLeft}, ${selectTop})`"
    >
      <div
        class="
          x-dropdown-wrapper
          dash-custom-dropdown-undefined-_widget_1554364871261
          bottom-left
          x-dropdown-bottom-enter-done
        "
      >
        <div class="inner-wrapper" style="min-width: 150px; max-width: 310px">
          <div class="x-dropdown-list">
            <div class="dropdown-items">
              <div class="list-block" @click="selectCanceel">
                <div class="x-dropdown-item" title="等于">
                  <span>等于</span>
                </div>
                <div class="x-dropdown-item is-focus" title="不等于">
                  <span>不等于</span>
                </div>
                <div class="x-dropdown-item" title="大于等于">
                  <span>大于等于</span>
                </div>
                <div class="x-dropdown-item" title="小于等于">
                  <span>小于等于</span>
                </div>
                <div class="x-dropdown-item selected" title="选择范围">
                  <span>选择范围</span>
                </div>
                <div class="x-dropdown-item" title="动态筛选">
                  <span>动态筛选</span>
                </div>
                <div class="x-dropdown-item" title="为空">
                  <span>为空</span>
                </div>
                <div class="x-dropdown-item" title="不为空">
                  <span>不为空</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ['selectLeft', 'selectTop', 'selectType'],
  components: {},
  data() {
    return {};
  },
  computed: {},
  methods: {
    selectCanceel(e) {
      this.$parent.isSelectShow = false;
      switch (this.$props.selectType) {
        case 0:
          this.$parent.selectState = e.target.innerText;
          break;
        case 1:
          this.$parent.selectState1 = e.target.innerText;
          break;
        case 2:
          this.$parent.selectState2 = e.target.innerText;
          break;
        default:
          break;
      }
    },
  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {
  },
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
};
</script>
<style scoped>
</style>