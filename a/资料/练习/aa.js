let a=new Promise((resolve,reject)=>{
    // resolve('成功')
    reject('失败')
})
let aa=a.catch(res=>console.log(res)).finally(()=>console.log('finally'))
// console.log(aa);