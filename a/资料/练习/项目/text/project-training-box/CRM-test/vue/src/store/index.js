/*
 * @Author: 王宁 1065860173@qq.com
 * @Date: 2022-06-09 15:11:00
 * @LastEditors: 王宁 1065860173@qq.com
 * @LastEditTime: 2022-06-14 10:55:32
 * @FilePath: \二组项目\project-training-box\CRM-test\vue\src\store\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import Vue from 'vue';
import Vuex from 'vuex';
import getters from './getters';
import user from '@/store/modules/user';
import permission from '@/store/modules/permission';
import createPersistedState from 'vuex-persistedstate';

Vue.use(Vuex);

const modules = {
  user,
  permission,
};

const store = new Vuex.Store({
  modules,
  plugins: [
    createPersistedState({
      reducer(val) {
        return {
          // 只储存state中的router_id and routes
          user: val.user,
          routes: val.permission.routes,
          router_id: val.user.router_id,
        };
      },
    }),
  ],
  getters,
});

window.store = store;
export default store;
