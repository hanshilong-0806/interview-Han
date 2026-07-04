<template>
  <div class="x-window-mask mask-appear-done mask-enter-done">
    <div class="fx-form-data-wrapper" style="width: 780px">
      <div class="form-data-header">
        <div class="header-title">违章记录</div>
        <div class="header-icon">
          <i class="x-icon iconfont-fx-pc icon-expand"></i>
        </div>
        <div class="header-icon" @click="MyAlertCancel">
          <i class="x-icon iconfont-fx-pc icon-close-normal"></i>
        </div>
      </div>
      <div class="form-data-container">
        <div class="data-wrapper">
          <div class="fx-form-data">
            <div class="data-menu">
              <div class="fx-data-menu">
                <div class="button-pane"></div>
                <div class="switch-pane">
                  <div class="fx-data-switch">
                    <div class="switch-btn active" @click="left">
                      <i class="x-icon iconfont-fx-pc icon-angle-left"></i>
                    </div>
                    <div class="switch-index">
                      {{ num + '/' + $parent.filmDataLength + '' }}
                    </div>
                    <div class="switch-btn active" @click="right">
                      <i class="x-icon iconfont-fx-pc icon-angle-right"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="data-content">
              <div class="widget-wrapper">
                <div class="form-widgets">
                  <div class="line-wrapper">
                    <div class="fx-form-data-widget x-grid-col-12">
                      <div class="widget-label">违章日期</div>
                      <div class="widget-data">
                        <div class="fx-form-datetime">
                          <div
                            class="fx-form-content-view"
                            data-watermark="暂无内容"
                          >
                            {{ rowData.violationTime }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="line-wrapper">
                    <div class="fx-form-data-widget x-grid-col-12">
                      <div class="widget-label">车牌号码</div>
                      <div class="widget-data">
                        <div class="fx-form-combo">
                          <div
                            class="fx-form-content-view"
                            data-watermark="暂无内容"
                          >
                            {{ rowData.violationCarNum }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="line-wrapper">
                    <div class="fx-form-data-widget x-grid-col-12">
                      <div class="widget-label">所属车队</div>
                      <div class="widget-data">
                        <div class="fx-form-text">
                          <div
                            class="fx-form-content-view"
                            data-watermark="暂无内容"
                          >
                            {{ rowData.violationFleet }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="line-wrapper">
                    <div class="fx-form-data-widget x-grid-col-12">
                      <div class="widget-label">违章人</div>
                      <div class="widget-data">
                        <div class="fx-form-user">
                          <div
                            class="fx-form-content-view"
                            data-watermark="暂无内容"
                          >
                            <div class="fx-user-view">
                              <div class="user-item clickable">
                                <span class="item-name">
                                  {{ rowData.violationName }}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="line-wrapper">
                    <div class="fx-form-data-widget x-grid-col-12">
                      <div class="widget-label">违章项目</div>
                      <div class="widget-data">
                        <div class="fx-form-combo">
                          <div
                            class="fx-form-content-view"
                            data-watermark="暂无内容"
                          >
                            {{ rowData.violationProject }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="line-wrapper">
                    <div class="fx-form-data-widget x-grid-col-12">
                      <div class="widget-label">违章地点</div>
                      <div class="widget-data">
                        <div class="fx-form-address">
                          <div
                            class="fx-form-content-view"
                            data-watermark="暂无内容"
                          >
                            {{ rowData.violationPlace }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="line-wrapper">
                    <div class="fx-form-data-widget x-grid-col-12">
                      <div class="widget-label">罚款</div>
                      <div class="widget-data">
                        <div class="fx-form-number">
                          <div
                            class="fx-form-content-view"
                            data-watermark="暂无内容"
                          >
                            {{ rowData.violationFine }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="line-wrapper">
                    <div class="fx-form-data-widget x-grid-col-12">
                      <div class="widget-label">扣分</div>
                      <div class="widget-data">
                        <div class="fx-form-number">
                          <div
                            class="fx-form-content-view"
                            data-watermark="暂无内容"
                          >
                            {{ rowData.violationPoint }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style="display: none"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style="display: none"><div></div></div>
    </div>
  </div>
</template>

<script>
export default {
  props: ['rowData'],
  components: {},
  data() {
    return {
      num: 1,
    };
  },
  computed: {
  },
  methods: {
    MyAlertCancel() {
      this.$parent.isMyAlertShow = false;
    },
    left() {
      if (this.num === 1) {
      } else {
        --this.num;
        this.$parent.rowData = this.$parent.tableData1[this.num - 1];
      }
    },
    right() {
      
      if (this.num === this.$parent.filmDataLength) {
      } else {
        ++this.num;
        this.$parent.rowData = this.$parent.tableData1[this.num - 1];
      }
    },
    // naum() {
    //   this.num = this.$parent.tableData1.indexOf((item) => {
    //     console.log(item.id);
    //     return this.$props.rowData.id === item.id;
    //   });
    // },
  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    console.log(this.$props.rowData.id);
    this.num = this.$parent.tableData1.findIndex((item) => {
      console.log(item.id);
        return this.$props.rowData.id === item.id;
      }) + 1;
      console.log(this.num);
  },
};
</script>
<style scoped>
</style>