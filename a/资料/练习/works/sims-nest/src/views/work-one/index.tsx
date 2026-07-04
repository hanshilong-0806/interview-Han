/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable array-callback-return */
/**
     * 总共需获得 100 个成绩大于 90 分，
     * 且时间在2021年12月3日之后的学生的课程成绩，
     * 并按各自成绩从大到小排列返回。
     * 
     * 
     * 浏览器最多可以有 6 个并行的网络请求
     * 尽可能在更短的时间内，运行完成得到结果
     * 尽可能用最少的请求次数
     * 

    */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { getData } from '../../api/promsie';

export default function WorkOne() {
  function rightTime(time: any) {
    // 时间大于12月03日的时间返回true 否则返回false
    console.log(time);
  }
  function getDataClick(): any {
    const arr: any = []; // 未加工数据
    let arr3 = []; // 最后结果数据
    // 并发数
    let requestCount = 0;
    // 请求完成开关
    let falg = false;

    function asyncLoad() {
      // 并发数++
      requestCount++;
      if (arr.length < 100 && requestCount <= 6 && !falg) {
        console.log('并发数：', requestCount);
        // 请求接口
        getData()
          .then((res: any) => {
            // 并发数-1
            requestCount--;
            // 查找符合要求的数据 成绩大于 90 分，且时间在2021年12月3日之后
            const arr1 = res.data.filter(
              (item: { score: number; time: any }) => {
                return (
                  item.score >= 90 &&
                  new Date(item.time).getTime() >=
                    new Date('2021/12/3').getTime()
                );
              }
            );
            // 添加到未加工数据
            arr.push(...arr1);
            // 当数据够100条,进行排序加工
            if (arr.length >= 100) {
              falg = !falg; // 关闭请求开关
              // 获取到排序完的数据
              arr3 = arr
                .splice(0, 100) // 截取前100条数据
                .sort(
                  // 按成绩从大到小排序
                  (a: { score: number }, b: { score: number }) =>
                    b.score - a.score
                );
              // 最后结果arr3
              console.log(arr3, '完成');
            }
          })
          .then((res) => {
            // 递归
            return asyncLoad();
          })
          .catch((res) => {
            requestCount--;
            // 递归
            return asyncLoad();
          });
      }
    }
    // 6次并发
    for (let i = 0; i < 6; i++) {
      asyncLoad();
    }
  }

  return (
    <>
      <h1>学生名单</h1>
      <button onClick={getDataClick}>获取学生名单</button>
    </>
  );
}
