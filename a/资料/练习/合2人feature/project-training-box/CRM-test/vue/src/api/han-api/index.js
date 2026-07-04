import request from '@/utils/request';

export function getHan(data) {
    return request({
      url: '/han/getHan',
      method: 'get',
      data,
    });
  }
  // han筛选保险数据
  export function gethansousuobaoxian(data){
    return request({
      url: '/han/gethansousuobaoxian',
      method: 'get',
      params:data,
    });
  }
  // han获取保险数据
  export function setBaoXianHan(){
    return request({
      url: '/han/setBaoXianHan',
      method: 'get',
    });
  }
  // han添加保险数据
  export function addBaoXianHan(data){
    return request({
      url: '/han/addBaoXianHan',
      method: 'post',
      data,
    });
  }
  // han筛选年检数据
  export function gethansousuonianjian(data){
    return request({
      url: '/han/gethansousuonianjian',
      method: 'get',
      params:data,
    });
  }
  // han获取年检数据
  export function setNianJianHan(){
    return request({
      url: '/han/setNianJianHan',
      method: 'get',
    });
  }
  // han添加年检图片
  export function setUploadnianjian(data){
    return request({
      url: '/han/setUploadnianjian',
      method: 'post',
      data,
    });
  }
  // han添加年检数据
  export function addNianJianHan(data){
    return request({
      url: '/han/addNianJianHan',
      method: 'post',
      data,
    });
  }
  // han修改管理员
  export function setuserHanobjfu(data){
    return request({
      url: '/han/setuserHanobjfu',
      method: 'post',
      data,
    });
  }
    // han删除管理员
  export function deluserHanobjfu(data){
    return request({
      url: '/han/deluserHanobjfu',
      method: 'post',
      data,
    });
  }
  // han添加管理员
  export function adduserHanobjfu(data){
    return request({
      url: '/han/adduserHanobjfu',
      method: 'post',
      data,
    });
  }
    // 查询管理员数据
  export function gethansousuouserdata(data) {

    return request({
      url: '/han/gethansousuouserdata',
      method: 'get',
      params:data,
    });
  }
  // 查询操作日志
  export function gethansousuoOperationlog(data) {

    return request({
      url: '/han/gethansousuoOperationlog',
      method: 'get',
      params:data,
    });
  }
  // 查询登录日志
  export function gethansousuologinlog(data) {

      return request({
        url: '/han/gethansousuologinlog',
        method: 'get',
        params:data,
      });
  }
  //获取 操作日志
  export function gethanOperationLog(){
    return request({
      url:'/han/gethanOperationLog',
      method:'get'
    })
  }
  //获取 登录日志
  export function getloginlog(){
    return request({
      url:'/han/getloginlog',
      method:'get'
    })
  }
  // 获取所有管理员
  export function getAllUserData(){
    return request({
      url: '/han/getAllUserData',
      method: 'get',
    });
  }
  // 修改管理员信息
  export function setUserDataHan(data) {
    return request({
      url: '/han/setUserDataHan',
      method: 'post',
      data,
    });
  }
  // 获取管理员信息
  export function getUserDataHan(data) {
    return request({
      url: '/han/getUserDataHan',
      method: 'get',
      params:data,
    });
  }
  // 添加管理员
  export function addSuperAdmin(data) {
    return request({
      url: '/users/addSuperAdmin',
      method: 'post',
      data,
    });
  }
  // 登陆日志 添加退出时间
  export function addEndLoginLog(data){
    console.log(1111);
    return request({
      url:'/han/endLoginLog',
      method:'post',
      data
    })
  }

export function setuserpasshan(data){
  return request({
    url:'/han/setuserpass',
    method:'post',
    data
  })
}

export function getHanSendCode(data) {
  return request({
    url: '/han/setSendVerification',
    method: 'get',
    params:data,
  });
}