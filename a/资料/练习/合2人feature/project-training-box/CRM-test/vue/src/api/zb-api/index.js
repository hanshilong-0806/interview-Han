import request from '@/utils/request'
// export function get(url, params) {
//   return request({
//     url,
//     method: 'GET',
//     params
//   })
// }
// export function post(url, data) {
//   return request({
//     url,
//     method: 'POST',
//     data
//   })
// }
export function getDate(params) {
  return request({
    url: '/zhao/alldate',
    method: 'get',
    params
  });
}
// 油卡提交信息回显
export function getYkTel(data) {
  return request({
    url: '/zhao/getYkTel',
    method: 'post',
    data:data
  });
}
export function ykCz(data) {
  return request({
    url: '/zhao/ykCz',
    method: 'post',
    data:data
  });
}
// 车辆提交信息回显
export function getClTel(data) {
  return request({
    url: '/zhao/getClTel',
    method: 'post',
    data:data
  });
}

export function clJy(data) {
  return request({
    url: '/zhao/clJy',
    method: 'post',
    data:data
  });
}

// 添加车辆（车牌号）
export function addCarPai(data) {
  return request({
    url: '/zhao/addCarPai',
    method: 'post',
    data:data
  });
}
// 删除车辆信息
export function delCarPai(data) {
  console.log(data,'--------------------------/zhao/delCarPai');
  return request({
    url: '/zhao/delCarPai',
    method: 'post',
    data:data
  });
}
// 删除全部车辆信息
export function delAllCarPai(data) {
  console.log(data,'--------------------------/zhao/delAllCarPai');
  return request({
    url: '/zhao/delAllCarPai',
    method: 'post',
    data:data
  });
}