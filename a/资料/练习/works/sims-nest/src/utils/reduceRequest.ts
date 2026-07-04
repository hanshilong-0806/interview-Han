/* eslint-disable @typescript-eslint/no-explicit-any */
// 实现断网重连
// 具体使用方法 ：reduceRequest(异步请求)(请求参数,重连次数,每次重连间隔时间)
// await 异步请求(请求参数)
// await reduceRequest(getUserInfo)({id:1},{retryCount:1000,retryInterval:1000})
// 失败重连 :
// 1. 失败的话 就不断的请求
// 2. 如果成功就不再请求 并且返回成功的数据
// 3. 重连的次数达到了 也不会再次请求
// 4. 最开始需要执行一次

// getTest1(1)  请求方法

// 接受一个异步请求 返回一个函数
export function reduceRequest(
  request: (...params: any[]) => Promise<any>
): (...args: any[]) => Promise<any> {
  // 返回函数的参数 1、异步请求的请求参数 2、重连次数和每次重连的间隔时间  返回值是一个Promise
  return function (params, { retryCount = 1000, retryInterval = 1000 }) {
    //   返回一个Promise
    return new Promise((resolve, reject) => {
      function executePromise(timer: NodeJS.Timer) {
        console.log(777);
        //   判断重连次数，当重连次数=0时清除定时器，调用reject()传入错误 不再重连
        if (retryCount <= 0) {
          console.log('重连次数到了', retryCount);
          clearInterval(timer);
          return reject(new Error('重连次数到了'));
        }
        // 重连次数减一
        retryCount -= 1;

        // 连接成功获取结果
        return request(params)
          .then((res) => {
            // 清除定时器
            clearInterval(timer);
            // 成功结果
            resolve(res);
          })
          .catch((res) => {
            //   失败继续重连
            console.log(888);
            reject(new Error(res));
          });
      }

      // 设置一个定时器，每过 retryInterval（重连次数和每次重连的间隔时间） 请求一次
      const timer = setInterval(() => {
        executePromise(timer);
      }, retryInterval);
      //   默认第一次执行请求
      executePromise(timer);
    });
  };
}
