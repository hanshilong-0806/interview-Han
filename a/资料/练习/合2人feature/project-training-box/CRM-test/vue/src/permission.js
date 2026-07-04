import router from './router';
import store from './store';
import { Message } from 'element-ui';
import NProgress from 'nprogress'; // progress bar
import 'nprogress/nprogress.css'; // progress bar style
import { getAccessToken } from '@/utils/storage'; // get token from storage
import getPageTitle from '@/utils/get-page-title';

NProgress.configure({ showSpinner: false }); // NProgress Configuration

const whiteList = ['/login', '/auth-redirect']; // no redirect whitelist

router.beforeEach(async (to, from, next) => {
  // start progress bar
  NProgress.start();

  // set page title
  document.title = getPageTitle(to.meta.title);

  // determine whether the user has logged in
  const hasToken = getAccessToken();

  if (hasToken) {
    if (to.path.startsWith('/login')) {
      // if is logged in, redirect to the home page
      next({ path: '/' });
      NProgress.done();
    } else {
      // teacher admin student
      // 确定用户是否已通过getInfo获得其权限角色
      const hasRouterId =
        store.getters.router_id && store.getters.router_id.length > 0;
      // roles === 视图id
      // 问题: 是否每次进入页面都验证用户视图
      // 如果仓库中有视图id 直接进入
      //  否则 获取视图id 进行筛选 生成动态路由
      // 问题: 无法捕获请求数据401
      // 遇到 401
      //  跳转到401页面还是跳转到登录页
      //  401在哪处理
      // 问题: token过期如何处理
      //  跳转到登录页
      // 解决:
      // 但凡遇到401 重定向到login页面 调用所有的登出操作
      // roles模式改成 viewid模式
      if (hasRouterId) {
        // 如果不是白名单内的 每次都校验token
        next();
      } else {
        try {
          // get user info
          // 注意：角色必须是对象数组
          // 例如：['admin']或，['developer'，'editor']
          await store.dispatch('user/getInfo');
          // 根据角色生成可访问的路由
          const accessRoutes = await store.dispatch(
            'permission/generateRoutes'
          );
          // 动态添加可访问的路由
          router.addRoutes(accessRoutes);
          // hack方法，以确保addRoutes是完整的
          // 设置replace：true，导航将不会留下历史记录
          next({ ...to, replace: true });
        } catch (error) {
          // 删除令牌并转到登录页面以重新登录
          await store.dispatch('user/resetToken');
          console.log(error);
          Message.error(error || 'Has Error');
          next(`/login?redirect=${to.path}`);
          NProgress.done();
        }
      }
    }
  } else {
    /* has no token */
    if (whiteList.indexOf(to.path) !== -1) {
      // in the free login whitelist, go directly
      next();
    } else {
      // 其他无权访问的页面将重定向到登录页面。
      next(`/login?redirect=${to.path}`);
      NProgress.done();
    }
  }
});

router.afterEach(() => {
  // finish progress bar
  NProgress.done();
});
