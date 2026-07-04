# Promise

### Promise 实例 then catch finally 方法

```js
catch: ƒ catch() // 如果是rejected的状态 就会走catch()
finally: ƒ finally() // 不论成功还是失败 最终都会走finally
then: ƒ then() : // 实例状态是 fulfilled 状态 会走then
```



### Promise 类      : 6个方法

```ts
// 以下几个方法都是通过传递promise数组的方式 得到的结果
all: Promise.all() // Promise.all([promise1,promise2,promise3]) 只有所有的promise状态都是fillied状态 才会得到结果
allSettled:  Promise.allSettled() // 每个异步都会得到结果，没个结果的状态通过对象的方式返回
any: Promise.any() // 只要有一个成功 就会走then 同时 不论是成功的结果还是失败的 any只会拿到一个结果
race: Promise.race() // 运行速度最快的那个结果  : 网络速度 3个服务器 接口都是一致的 一个接口请求的时候 哪个快就用哪个结果 前后端交互的速度就会更快

// Promise.reject()
// Promise.resolve()
reject: ƒ reject() // 返回值也是一个Promise : 状态 : rejected
resolve: ƒ resolve() // 返回值是一个Promise : 状态 : fulfilled  : 完成

// 通过这两种方式就可以返回Promise的实例
// new Promise() // 生成实例 : 写的很多 
// Promise.reject()
// ajax 拦截 : 结果 // axios : await res.data
// return Promise.reject(new Error()) 

// Promise的状态有几个 : 
// 1. pending : 等待 
// 2. fulfilled : 完成的状态
// 3. rejected : 失败
```

### Promis 源码简单实现

```js
function MyPromise(fn) {
  this.status = 'pending'; // 状态 执行resolve之后 变成 fulfilled状态 执行reject() 变成rejected状态
  this.value = undefined; // 值
  const _this = this;
  // 参数是方法
  // this.resolve = (){}
  function resolve(value) {
    if (_this.status === 'pending') {
      _this.status = 'fulfilled';
      _this.value = value;
      // 发布订阅
      // 触发一个回调
    }
  }
  function reject(value) {
    if (_this.status === 'pending') {
      _this.status = 'rejected';
      _this.value = value;
      // 发布订阅
      // 触发一个回调
    }
  }
  fn(resolve, reject); // 参数为resolve 和 reject
}
// .then 方法
MyPromise.prototype.then = function (onFulfilled, onRejected) {
  const _this = this;
  return new MyPromise((resolve, reject) => {
    if (_this.status === 'fulfilled') {
      onFulfilled && onFulfilled(_this.value);
    }
    if (_this.status === 'rejected') {
      onRejected && onRejected(_this.value);
    }
    if (_this.status === 'pending') {
      setTimeout(() => {
        // console.log(_this.status, onFulfilled);
        _this.status === 'fulfilled' &&
          onFulfilled &&
          onFulfilled(_this.value) &&
          resolve(_this.value);
        _this.status === 'rejected' && // 如果onRejected有参数
          onRejected &&
          onRejected(_this.value) &&
          reject(_this.value);
      }, 10);
    }
  });
};
// .catch 方法
MyPromise.prototype.catch = function (onRejected) {
  return this.then(null, onRejected);
};
// finally 方法
MyPromise.prototype.finally = function (onFinally) {
  return this.then(
    (value) => {
      onFinally();
      return value;
    },
    (value) => {
      onFinally();
      return value;
    }
  );
};

/**
 * all :
 * 1. 根据传递多来的promises 所有的promise 并行执行
 * 2. 执行结束 可以拿到结果 通过resolve传递给.then
 * 3. 问题: 怎么判断所有的结果都拿到了
 * @param {*} promises : promise数组
 * @return {Promise}
 */
MyPromise.all = function (promises) {
  return new MyPromise(function (resolve, reject) {
    let count = 0;
    const values = [];
    promises.forEach(function (promise, index) {
      promise.then(
        function (value) {
          values[index] = value;
          count++;
          if (count === promises.length) {
            resolve(values);
          }
        },
        function (value) {
          reject(value);
        }
      );
    });
  });
};

MyPromise.allSettled = function (promises) {
  return new MyPromise(function (resolve, reject) {
    const values = [];
    let count = 0;
    promises.forEach((promise, index) => {
      promise.then(
        function (value) {
          count++;
          console.log(count, '成功');
          values[index] = { status: 'funfilled', value };
          if (count === promises.length) {
            resolve(values);
          }
        },
        function (value) {
          count++;
          console.log(count, '失败');
          values[index] = { status: 'rejected', value };
          if (count === promises.length) {
            resolve(values);
          }
        }
      );
    });
  });
};

MyPromise.race = function (promises) {
  return new MyPromise(function (resolve, reject) {
    promises.forEach((promise, index) => {
      promise.then(
        function (value) {
          resolve(value);
        },
        function (value) {
          resolve(value);
        }
      );
    });
  });
};

MyPromise.race([
  new MyPromise((resolve) => setTimeout(() => resolve(1), 0)),
  new MyPromise((resolve, reject) => setTimeout(() => reject(2), 0)),
]).then((res) => console.log(res));
// p.catch((err) => {
//   console.log(err); // 123
// });

```

