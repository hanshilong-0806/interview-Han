function MyPromise(fun){
    this.status='pending'  //状态 
    this.value=undefined   // 值
    const _this=this       //实例

    // 1、修改状态为fulfilled 完成状态
    // 2、给value赋值
    function resolve(value){
        if(_this.status==='pending'){
            _this.status='fulfilled'
            _this.value=value
        }
    }
    // 1、修改状态为 rejected 失败状态  
    // 2、给value赋值
    function reject(value){
        if(_this.status==='pending'){
            _this.status='rejected'
            _this.value=value
        }
    }

    fun(resolve,reject)
}

// 将.then挂载到prototype上，接受两个回调 成功回调onFulFilled 失败回调onRejected
MyPromise.prototype.then=function(onFulFilled,onRejected){
    const _this=this
    // .then 抛出一个MyPromise 
    return new MyPromise((resolve,reject)=>{
        // 状态为成功时调用成功回调 onFulFilled 并把value传回去
        if(_this.status==='fulfilled'){
            onFulFilled(_this.value)
        }
        // 状态为失败时调用失败回调 onRejected 并把value传回去
        if(_this.status==='rejected'){
            onRejected(_this.value)
        }
        // 状态为pending时说明是异步执行，将调用的回调改成异步执行
        if(_this.status==='pending'){
            setTimeout(() => {
            // 状态是成功fulfilled时，并且 成功回调 onFulFilled存在就调用成功回调onFulFilled 并把value传回去，当前MyPromise 调用 resolve并传入value
            _this.status==='fulfilled' &&
            onFulFilled &&
            onFulFilled(_this.value)&&
            resolve(_this._value)
            // 状态是成功rejected时，并且 失败回调 rejected 存在就调用失败回调 rejected 并把value传回去，当前MyPromise 调用 reject 并传入value
            _this.status==='rejected' &&
            onRejected &&
            onRejected(_this.value)&&
            reject(_this.value)
            }, 0);
        }
    })
}
// 将.catch 挂载到prototype上，接收一个失败回调 
MyPromise.prototype.catch=function(onRejected){
    // 调用.then放法传入失败回调，成功回调为null
    return this.then(null,onRejected)
}
// 将.finally 挂载到prototype上，接收一个回调 
MyPromise.prototype.finally=function(onFinally){
    // 调用.then 传入两个回调（一个成功回调，一个失败回调），在两个回调中都调用 onFinally回调 使不管成功还是失败都执行 this.finally
    return this.then((value)=>{
      onFinally()
      return value  
    },(value)=>{
        onFinally()
        return value
    })
}
let aa=new MyPromise((resolve,reject)=>{
    setTimeout(() => {
        resolve('成功')        
    }, 0);
    // reject('失败')
})
let aaa=aa.finally(()=>console.log('finally'))
// console.log(aaa);