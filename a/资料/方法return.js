function one(callback) {
    setTimeout(()=>{
        callback('这是传递的数据')
    },5000)
}

function two() {
   return new Promise(resolve=>{
        one(resolve)
    })
}
two().then(res=>{
    console.log(res,'1111');
})

