/*
 * @Author: 王宁 1065860173@qq.com
 * @Date: 2022-06-09 15:11:00
 * @LastEditors: 王宁 1065860173@qq.com
 * @LastEditTime: 2022-06-11 10:07:24
 * @FilePath: \二组项目\project-training-box\CRM-test\vue\src\main.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import Vue from 'vue';
import App from './App';
import router from './router';
import store from '@/store';
import './permission';
import './styles/index.scss';
import 'element-ui/lib/theme-chalk/index.css';
import Element from 'element-ui';
import '@/icons';
import permissionDirective from '@/directive/permission';
import 'mavon-editor/dist/css/index.css';
import mavonEditor from 'mavon-editor';
import * as filters from '@/filters/';
// 引入echarts
import * as echarts from 'echarts';
Vue.prototype.$echarts = echarts;

Vue.config.productionTip = false;

// use
Vue.use(mavonEditor);
Vue.use(Element);
Vue.use(permissionDirective);

// 注册全局filters
Object.keys(filters).forEach((key) => {
  Vue.filter(key, filters[key]);
});

// eslint-disable-next-line no-new
new Vue({
  el: '#app',
  router,
  store,
  render: (h) => h(App),
});
