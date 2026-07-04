/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react';

export default function Processasync(): JSX.Element {
  // 1. 创建统一的Promise实例
  let p = Promise.resolve();

  // 封装一个函数，传入函数实现控制异步流程
  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  function asyncProcess(
    asyncFun: (logo: number, time: number) => Promise<any>
  ): (logo: number, time: number) => Promise<any> {
    // 返回一个函数
    return function (logo: number, time: number) {
      // 每一次的.then返回的都是一个Promise实例
      // p.then().then().then()
      // 通过Promise的链式调用 控制了异步流程
      p = p.then(() => {
        return asyncFun(logo, time);
      });

      return p;
    };
  }

  function getAsync(logo: number, time: number): Promise<any> {
    // 返回一个Promise对象
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const result = { logo, data: 'success' };
        console.log(result);
        resolve(result);
      }, time);
    });
  }
  return (
    <>
      <h2>流程控制</h2>

      <button
        onClick={() => {
          asyncProcess(getAsync)(1, 200);
          // p = p.then(() => {
          //   return getAsync(1, 200);
          // });
        }}
      >
        异步请求1
      </button>
      <button
        onClick={() => {
          asyncProcess(getAsync)(2, 1000);
          // p = p.then(() => {
          //   return getAsync(2, 1000);
          // });
        }}
      >
        异步请求2
      </button>
      <button
        onClick={() => {
          asyncProcess(getAsync)(3, 2000);
          // p = p.then(() => {
          //   return getAsync(3, 2000);
          // });
        }}
      >
        异步请求3
      </button>
    </>
  );
}
