function p1(){
    return new Promise((resolve,reject)=>{
        let num = Math.floor(Math.random() * (10+ 1));
        // if(num>5){
            return resolve(1)
        // }
        // return resolve(null)
    })
}

function p2(){
    return new Promise((resolve,reject)=>{
        let num = Math.floor(Math.random() * (10+ 1));
        // if(num>5){
            return reject(2)
        // }
        // return resolve(null)
    })
}

function p3(){
    return new Promise((resolve,reject)=>{
        let num = Math.floor(Math.random() * (10+ 1));
        // if(num>5){
            return resolve(3)
        // }
        // return resolve(null)
    })
}
// Promise.all([p1(),p2(),p3()]).then(res=>{console.log(res);}) //[ null, 2, 3 ]

// allSettled   any  race


Promise.allSettled([p1(),p2(),p3()]).then(res=>{console.log(res);}) 
// 输出一个数组，每一项是个对象，执行状态 reject rejected状态  reason reject输出值
// 执行状态 resolve fulfilled  value resolve

// // [
// //     { status: 'rejected', reason: 1 }, reject()
// //     { status: 'fulfilled', value: null },  resolve()
// //     { status: 'fulfilled', value: 3 }
// // ]

Promise.any([p1(),p2(),p3()]).then(res=>{console.log(res);}) 



Promise.race([p1(),p2(),p3()]).then(res=>{console.log(res);}) 

