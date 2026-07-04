import request from '@/utils/request';

// 获取车队信息
export function getMotorcadeData(data) {
    return request({
      url: '/jun/getMotorcadeData',
      method: 'get',
      params:data,
    });
}

// 获取油卡信息
export function getOilCardData(data) {
    return request({
      url: '/jun/getOilCardData',
      method: 'get',
      params:data,
    });
}

// 获取车辆信息
export function getCarData(data) {
  return request({
    url: '/jun/getCarData',
    method: 'get',
    params:data,
  });
}

// 获取车辆配件信息    
export function getAccessoriesData(data) {
  return request({
    url: '/jun/getAccessoriesData',
    method: 'get',
    params:data,
  });
}

// 获取驾驶员信息    
export function getDriverData(data) {
  return request({
    url: '/jun/getDriverData',
    method: 'get',
    params:data,
  });
}

// 车队信息 添加提交
export function addMotorcadeData(data){
  return request({
    url:'/jun/addMotorcadeData',
    method:'post',
    data
  })
}

// 车队信息 批量删除
export function motorcadeDelAll(data){
  return request({
    url:'/jun/motorcadeDelAll',
    method:'post',
    data
  })
}

// 油卡信息 添加提交
export function addOilCardData(data){
  return request({
    url:'/jun/addOilCardData',
    method:'post',
    data
  })
}

// 油卡信息 批量删除
export function oilCardDelAll(data){
  return request({
    url:'/jun/oilCardDelAll',
    method:'post',
    data
  })
}

// 车辆配件信息 添加提交
export function addAccessoriesData(data){
  return request({
    url:'/jun/addAccessoriesData',
    method:'post',
    data
  })
}

// 车辆信息 批量删除
export function cardDelAll(data){
  return request({
    url:'/jun/cardDelAll',
    method:'post',
    data
  })
}

// 驾驶员信息 批量删除
export function driverDelAll(data){
  return request({
    url:'/jun/driverDelAll',
    method:'post',
    data
  })
}

// 车辆配件信息 批量删除   
export function accessoriesDelAll(data){
  return request({
    url:'/jun/accessoriesDelAll',
    method:'post',
    data
  })
}

// 车辆信息 添加提交
export function addCarData(data){
  return request({
    url:'/jun/addCarData',
    method:'post',
    data
  })
}

// 驾驶员信息 添加提交
export function addDriverData(data){
  return request({
    url:'/jun/addDriverData',
    method:'post',
    data
  })
}

// 车队信息 编辑提交
export function compileMotorcadeData(data){
  return request({
    url:'/jun/compileMotorcadeData',
    method:'post',
    data
  })
}

// 油卡信息 编辑提交
export function compileOilCardData(data){
  return request({
    url:'/jun/compileOilCardData',
    method:'post',
    data
  })
}

// 车辆配件信息 编辑提交
export function compileAccessoriesData(data){
  return request({
    url:'/jun/compileAccessoriesData',
    method:'post',
    data
  })
}