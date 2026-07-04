/*
 * @Author: 陈苏闽 453690558@qq.com
 * @Date: 2022-06-10 16:38:36
 * @LastEditors: 陈苏闽 453690558@qq.com
 * @LastEditTime: 2022-06-13 23:03:55
 * @FilePath: \long\vue\src\api\chen-api\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request';

export function getViolationData(data) {
    return request({
        url: '/chen/getViolationData',
        method: 'get',
        params: data,
    });
}
export function getViolationData1(data) {
    return request({
        url: '/chen/getViolationData1',
        method: 'get',
        params: data,
    });
}
export function getCarNumData(data) {
    return request({
        url: '/chen/getCarNumData',
        method: 'get',
        params: data,
    });
}
export function getDriverData(data) {
    return request({
        url: '/chen/getDriverData',
        method: 'get',
        params: data,
    });
}
export function getFleetData(data) {
    return request({
        url: '/chen/getFleetData',
        method: 'get',
        params: data,
    });
}
export function addViolation(data) {
    console.log(data);
    return request({
        url: '/chen/addViolation',
        method: 'post',
        data,
    });
}
