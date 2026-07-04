const getters = {
  cachedViews: (state) => state.user.cachedViews,
  avatar: (state) => state.user.avatar,
  access_token: (state) => state.user.access_token,
  refresh_token: (state) => state.user.refresh_token,
  name: (state) => state.user.name,
  permission_routes: (state) => state.permission.routes,
  router_id: (state) => state.user.router_id,
};
export default getters;
