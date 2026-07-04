<!--
 * @Author: 王宁 1065860173@qq.com
 * @Date: 2022-06-09 15:11:00
 * @LastEditors: 王宁 1065860173@qq.com
 * @LastEditTime: 2022-06-13 23:52:18
 * @FilePath: \二组项目\project-training-box\CRM-test\vue\src\views\pages\tongji\bumen\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class='box'>
    <div class="dashboard-panel" tabindex="-1">
      <div class="fx-dash-layout">
        <div class="fx-dash-container dash-widget" data-source="_widget_1554707577382#5ca5cbf3b1e6ec4697ac0700@629d6ed4868b39000859f3c1" style="top: 12px; left: 20px; width: 350px; height: 80px;">
          <div class="fx-dash-filter">
            <div class="filter-head">
              <div class="head-label">用车部门</div>
              <div class="head-method">
                <div class="x-combo dash-custom-method-undefined-_widget_1554707577382" tabindex="0">
                  <div class="x-dropdown-trigger">
                    <div class="dropdown-custom-trigger">
                      <div class="method-combo-trigger"><span>等于任意一个</span><i class="x-icon iconfont-fx-pc icon-arrow-down"></i></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="filter-content">
              <div class="fx-dash-dept-filter">
                <div class="fx-combo combo-single dash-custom-dept-undefined">
                  <div class="combo-inner">
                    <div class="combo-value"></div><i class="x-icon combo-icon dropdown-icon x-iconfont icon-down"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="fx-dash-container dash-widget" data-source="_widget_1554707577397#5ca5cbf3b1e6ec4697ac0700@629d6ed4868b39000859f3c1" style="top: 12px; left: 380px; width:425.667px; height: 80px;">
          <div class="fx-dash-filter">
            <div class="filter-head">
              <div class="head-label">用车时间</div>
              <div class="head-method">
                <div class="x-combo dash-custom-method-undefined-_widget_1554707577397" tabindex="0">
                  <div class="x-dropdown-trigger">
                    <div class="dropdown-custom-trigger">
                      <div class="method-combo-trigger"><span>选择范围</span><i class="x-icon iconfont-fx-pc icon-arrow-down"></i></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="filter-content">
              <div class="fx-dash-date-filter">
                <div class="fx-dash-date-limit">
                  <div class="limit-item">
                    <div class="x-datetime dash-custom-date-undefined has-clear">
                      <div class="datetime-label" tabindex="0">
                        <div class="x-input x-date-input input-normal">
                          <div class="x-inner-wrapper"><input type="text" tabindex="-1" class="input-inner" autocomplete="new-password" value=""></div>
                        </div>
                      </div><i class="x-icon datetime-icon x-iconfont icon-calendar"></i><i class="x-icon clear-icon x-iconfont icon-close-circle"></i>
                    </div>
                  </div>
                  <div class="limit-to">~</div>
                  <div class="limit-item">
                    <div class="x-datetime dash-custom-date-undefined has-clear">
                      <div class="datetime-label" tabindex="0">
                        <div class="x-input x-date-input input-normal">
                          <div class="x-inner-wrapper"><input type="text" tabindex="-1" class="input-inner" autocomplete="new-password" value=""></div>
                        </div>
                      </div><i class="x-icon datetime-icon x-iconfont icon-calendar"></i><i class="x-icon clear-icon x-iconfont icon-close-circle"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="fx-dash-container dash-widget" data-source="_widget_1554707586650#5ca5cbf3b1e6ec4697ac0700@629d6ed4868b39000859f3c1" style="top: 102px; left: 20px; width: 790px; height: 485px;">
          <div class="container-header">
            <div class="header-operate">
              <div class="operate-btn"><i class="x-icon iconfont-fx-pc icon-export"></i></div>
              <div class="operate-btn"><i class="x-icon iconfont-fx-pc icon-async"></i></div>
              <div class="operate-btn"><i class="x-icon iconfont-fx-pc icon-sort"></i></div>
              <div class="operate-btn"><i class="x-icon iconfont-fx-pc icon-enlarge"></i></div>
            </div>
            <div class="header-title" title="部门每月用车统计表">部门每月用车统计表</div>
          </div>
          <div class="container-content">
            <div class="fx-pivot-table dash-custom-pivot-table-undefined">
              <div class="table-wrapper">
                <div class="x-virtual-table config-row-height-table table-row-auto-height has-cell-border">
                  <div class="virtual-table-wrapper">
                    <div class="table-header no-scrollbar fixed">
                      <table>
                        <colgroup>
                          <col style="width: 150px;">
                          <col style="width: 150px;">
                          <col style="width: 100px;">
                          <col style="width: 100px;">
                        </colgroup>
                        <thead>
                          <tr class="table-header-row first last">
                            <th class="table-header-cell first fixed-left " colspan="1" rowspan="1" style="position: sticky; left: 0px;"><span class="header-cell-wrapper"><span class="header-cell-content">出车时间</span></span><span class="resize-spanner"></span></th>
                            <th class="table-header-cell fixed-left " colspan="1" rowspan="1" style="position: sticky; left: 150px;"><span class="header-cell-wrapper"><span class="header-cell-content">用车部门</span></span><span class="resize-spanner"></span></th>
                            <th class="table-header-cell" colspan="1" rowspan="1"><span class="header-cell-wrapper"><span class="header-cell-content">用车次数</span></span><span class="resize-spanner"></span></th>
                            <th class="table-header-cell last" colspan="1" rowspan="1"><span class="header-cell-wrapper"><span class="header-cell-content">行驶里程</span></span><span class="resize-spanner"></span></th>
                          </tr>
                        </thead>
                      </table>
                    </div>
                    <div class="table-body" style="padding-top: 0px; padding-bottom: 0px; min-height: 383px;">
                      <table>
                        <colgroup>
                          <col style="width: 150px;">
                          <col style="width: 150px;">
                          <col style="width: 100px;">
                          <col style="width: 100px;">
                        </colgroup>
                        <tbody>
                          <tr class="table-row first even" data-rowindex="0">
                            <td class="table-cell col-title first fixed-left " style="cursor: pointer; position: sticky; left: 0px;">
                              <div class="cell-content">2019年03月</div>
                            </td>
                            <td class="table-cell col-title fixed-left last-fixed-left " style="cursor: pointer; position: sticky; left: 150px;">
                              <div class="cell-content">振濤國際集團有限公司</div>
                            </td>
                            <td class="table-cell" style="text-align: right; cursor: pointer;">
                              <div class="cell-content">1</div>
                            </td>
                            <td class="table-cell last" style="text-align: right; cursor: pointer;">
                              <div class="cell-content">651</div>
                            </td>
                          </tr>
                          <tr class="table-row odd" data-rowindex="1">
                            <td class="table-cell col-title first fixed-left " style="cursor: pointer; position: sticky; left: 0px;">
                              <div class="cell-content">2019年02月</div>
                            </td>
                            <td class="table-cell col-title fixed-left last-fixed-left " style="cursor: pointer; position: sticky; left: 150px;">
                              <div class="cell-content">振濤國際集團有限公司</div>
                            </td>
                            <td class="table-cell" style="text-align: right; cursor: pointer;">
                              <div class="cell-content">2</div>
                            </td>
                            <td class="table-cell last" style="text-align: right; cursor: pointer;">
                              <div class="cell-content">546</div>
                            </td>
                          </tr>
                          <tr class="table-row last even" data-rowindex="2">
                            <td class="table-cell col-title last-fix-left first fixed-left " colspan="2" style="position: sticky; left: 0px;">
                              <div class="cell-content">汇总</div>
                            </td>
                            <td class="table-cell" style="text-align: right; cursor: pointer;">
                              <div class="cell-content">3</div>
                            </td>
                            <td class="table-cell last" style="text-align: right; cursor: pointer;">
                              <div class="cell-content">1197</div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div class="fixed-shadow-mask" style="left: 0px; width: 320px;">
                      <div class="fixed-shadow left"></div>
                    </div>
                  </div>
                  <div class="horizontal-scroll-container show" style="margin-top: -10px;">
                    <div class="scroll-item" style="width: 500px;"></div>
                  </div>
                  <div class="column-resize-line"></div>
                </div>
              </div>
              <div class="x-pagination">
                <div class="pagination-left"><span class="count"></span></div>
                <div class="pagination-right">
                  <div class="page-jump">
                    <div class="page-input-wrapper border">
                      <div class="x-input-number page-input size-small no-control-btn"><input class="inner-input" value="1"></div>
                      <div class="fake-placeholder">1</div>
                    </div><span class="total-page"> / 1</span>
                  </div>
                  <div class="page-turn">
                    <div class="page-turn-first border page-btn-disabled"><i class="x-icon x-iconfont icon-vertical-left"></i></div>
                    <div class="page-turn-pre border page-btn-disabled"><i class="x-icon x-iconfont icon-left"></i></div>
                    <div class="page-turn-next border page-btn-disabled"><i class="x-icon x-iconfont icon-right"></i></div>
                    <div class="page-turn-last border page-btn-disabled"><i class="x-icon x-iconfont icon-vertical-right"></i></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="fx-dash-container dash-widget" data-source="_widget_1554707627017#5ca5cbf3b1e6ec4697ac0700@629d6ed4868b39000859f3c1" style="top: 12px; left: 825px; width: 865px; height: 575px;">
          <div class="container-header">
            <div class="header-operate">
              <div class="operate-btn"><i class="x-icon iconfont-fx-pc icon-export"></i></div>
              <div class="operate-btn"><i class="x-icon iconfont-fx-pc icon-async"></i></div>
              <div class="operate-btn"><i class="x-icon iconfont-fx-pc icon-sort"></i></div>
              <div class="operate-btn"><i class="x-icon iconfont-fx-pc icon-enlarge"></i></div>
            </div>
            <div class="header-title" title="部门用车统计">部门用车统计</div>
          </div>
          <div class="container-content">
            <div class="fx-pivot-table dash-custom-pivot-table-undefined">
              <div class="table-wrapper">
                <div class="x-virtual-table config-row-height-table table-row-auto-height has-cell-border">
                  <div class="virtual-table-wrapper">
                    <div class="table-header no-scrollbar fixed">
                      <table>
                        <colgroup>
                          <col style="width: 150px;">
                          <col style="width: 100px;">
                          <col style="width: 100px;">
                          <col>
                        </colgroup>
                        <thead>
                          <tr class="table-header-row first last">
                            <th class="table-header-cell first fixed-left " colspan="1" rowspan="1" style="position: sticky; left: 0px;"><span class="header-cell-wrapper"><span class="header-cell-content">用车部门</span></span><span class="resize-spanner"></span></th>
                            <th class="table-header-cell" colspan="1" rowspan="1"><span class="header-cell-wrapper"><span class="header-cell-content">用车次数</span></span><span class="resize-spanner"></span></th>
                            <th class="table-header-cell" colspan="1" rowspan="1"><span class="header-cell-wrapper"><span class="header-cell-content">行驶里程</span></span><span class="resize-spanner"></span></th>
                            <th class="table-header-cell last" colspan="1" rowspan="1"><span class="header-cell-wrapper"><span class="header-cell-content"></span></span><span class="resize-spanner"></span></th>
                          </tr>
                        </thead>
                      </table>
                    </div>
                    <div class="table-body" style="padding-top: 0px; padding-bottom: 0px; min-height: 473px;">
                      <table>
                        <colgroup>
                          <col style="width: 150px;">
                          <col style="width: 100px;">
                          <col style="width: 100px;">
                          <col>
                        </colgroup>
                        <tbody>
                          <tr class="table-row first even" data-rowindex="0">
                            <td class="table-cell col-title first fixed-left last-fixed-left " style="cursor: pointer; position: sticky; left: 0px;">
                              <div class="cell-content">振濤國際集團有限公司</div>
                            </td>
                            <td class="table-cell" style="text-align: right; cursor: pointer;">
                              <div class="cell-content">3</div>
                            </td>
                            <td class="table-cell" style="text-align: right; cursor: pointer;">
                              <div class="cell-content">1197</div>
                            </td>
                            <td class="table-cell last">
                              <div class="cell-content"></div>
                            </td>
                          </tr>
                          <tr class="table-row last odd" data-rowindex="1">
                            <td class="table-cell col-title last-fix-left first fixed-left last-fixed-left " colspan="1" style="position: sticky; left: 0px;">
                              <div class="cell-content">汇总</div>
                            </td>
                            <td class="table-cell" style="text-align: right; cursor: pointer;">
                              <div class="cell-content">3</div>
                            </td>
                            <td class="table-cell" style="text-align: right; cursor: pointer;">
                              <div class="cell-content">1197</div>
                            </td>
                            <td class="table-cell last">
                              <div class="cell-content"></div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div class="horizontal-scroll-container" style="margin-top: -10px;">
                    <div class="scroll-item" style="width: 496px;"></div>
                  </div>
                  <div class="column-resize-line"></div>
                </div>
              </div>
              <div class="x-pagination">
                <div class="pagination-left"><span class="count"></span></div>
                <div class="pagination-right">
                  <div class="page-jump">
                    <div class="page-input-wrapper border">
                      <div class="x-input-number page-input size-small no-control-btn"><input class="inner-input" value="1"></div>
                      <div class="fake-placeholder">1</div>
                    </div><span class="total-page"> / 1</span>
                  </div>
                  <div class="page-turn">
                    <div class="page-turn-first border page-btn-disabled"><i class="x-icon x-iconfont icon-vertical-left"></i></div>
                    <div class="page-turn-pre border page-btn-disabled"><i class="x-icon x-iconfont icon-left"></i></div>
                    <div class="page-turn-next border page-btn-disabled"><i class="x-icon x-iconfont icon-right"></i></div>
                    <div class="page-turn-last border page-btn-disabled"><i class="x-icon x-iconfont icon-vertical-right"></i></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="dash-gap" style="top: 617px; height: 10px;"></div>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  //import引入的组件需要注入到对象中才能使用
  components: {},
  data() {
    //这里存放数据
    return {

    };
  },
  computed: {},
  watch: {},
  methods: {

  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  beforeCreate() { }, //生命周期 - 创建之前
  beforeMount() { }, //生命周期 - 挂载之前
  beforeUpdate() { }, //生命周期 - 更新之前
  updated() { }, //生命周期 - 更新之后
  beforeDestroy() { }, //生命周期 - 销毁之前
  destroyed() { }, //生命周期 - 销毁完成
  activated() { }, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style scoped>
/*@import url(); 引入公共css类*/
@import url(./index.css);
</style>