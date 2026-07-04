<template>
  <div class="x-popup-container" style="height: 0px; position: relative">
    <div
      class="x-popup x-dropdown x-dropdown-content"
      :style="`position: absolute; transform: matrix(1, 0, 0, 1, ${selectLeft}, ${selectTop})`"
    >
      <div
        class="
          x-dropdown-wrapper
          dash-custom-combo-check-dropdown-undefined
          fx-dash-custom-combo-check-dropdown
          has-search
          bottom-left
          x-dropdown-bottom-enter-done
        "
      >
        <div class="x-search-input dropdown-search-input">
          <div class="input-wrapper">
            <div class="input-content">
              <div class="input-prefix">
                <i class="x-icon x-iconfont icon-search"></i>
              </div>
              <input
                type="text"
                placeholder="搜索 (多个关键词用空格隔开)"
                value=""
              />
            </div>
          </div>
        </div>
        <div class="inner-wrapper" style="min-width: 388px; max-width: 310px">
          <div class="x-dropdown-list" @click="selectCanceel">
            <div>
              <div class="x-check dropdown-check-all">
                <div class="x-check-wrapper" tabindex="-1">
                  <label class="check-label size-normal">
                    <span class="check-icon"></span>
                    <input type="checkbox" class="check-origin" value="" />
                    <span class="check-text">全选</span>
                  </label>
                </div>
              </div>
            </div>
            <div class="dropdown-items">
              <div class="list-block is-multi">
                <div
                  class="x-dropdown-item item-select-empty is-check is-focus"
                  title="未填写"
                >
                  <div class="dropdown-check">
                    <div class="x-check">
                      <div class="x-check-wrapper" tabindex="-1">
                        <label class="check-label size-normal is-only-icon">
                          <span class="check-icon"></span>
                          <input
                            type="checkbox"
                            class="check-origin"
                            value="fx_param_empty"
                          />
                        </label>
                      </div>
                    </div>
                    <span class="check-content"><span>未填写</span></span>
                  </div>
                </div>
                <div class="x-dropdown-item is-check" title="1车队">
                  <div class="dropdown-check">
                    <div class="x-check">
                      <div class="x-check-wrapper" tabindex="-1">
                        <label class="check-label size-normal is-only-icon">
                          <span class="check-icon"></span>
                          <input
                            type="checkbox"
                            class="check-origin"
                            value="1车队"
                          />
                        </label>
                      </div>
                    </div>
                    <span class="check-content"><span>1车队</span></span>
                  </div>
                </div>
                <div class="x-dropdown-item is-check" title="4车队">
                  <div class="dropdown-check">
                    <div class="x-check">
                      <div class="x-check-wrapper" tabindex="-1">
                        <label class="check-label size-normal is-only-icon">
                          <span class="check-icon"></span>
                          <input
                            type="checkbox"
                            class="check-origin"
                            value="4车队"
                          />
                        </label>
                      </div>
                    </div>
                    <span class="check-content"><span>4车队</span></span>
                  </div>
                </div>
                <div class="x-dropdown-item is-check" title="5车队">
                  <div class="dropdown-check">
                    <div class="x-check">
                      <div class="x-check-wrapper" tabindex="-1">
                        <label class="check-label size-normal is-only-icon">
                          <span class="check-icon"></span>
                          <input
                            type="checkbox"
                            class="check-origin"
                            value="5车队"
                          />
                        </label>
                      </div>
                    </div>
                    <span class="check-content"><span>5车队</span></span>
                  </div>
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
    //   switch (this.$props.selectType) {
    //     case 0:
    //       this.$parent.selectState = e.target.innerText;
    //       break;
    //     case 1:
    //       this.$parent.selectState1 = e.target.innerText;
    //       break;
    //     case 2:
    //       this.$parent.selectState2 = e.target.innerText;
    //       break;
    //     default:
    //       break;
    //   }
    },
  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
};
</script>
<style scoped>
</style>