function mylight(value,time){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log(value);
            resolve()
        },time)
    })
}

let step =()=>{
    Promise.resolve()
    .then(() => {
    //此处的return返回了新的promise,然后执行后面的.then
        return mylight('red',3000)
        
    })
    .then((res) => {
        return mylight('yellow',2000)
    })
    .then((res) => {
        return mylight('green',1000)
    }).then(res=>{
        return mylight('yellow',2000)
    })
    // .then(res=>{
      // 递归执行
    //    step()
    // })
}
// step()

const arr = [
    {
        color:"red",
        time:3000,
    },
    {
        color:'green',
        time:1000,
    },
    {
        color:'yellow',
        time:2000
    }
]

function fun(arr){
    arr.reduce((pre,next)=>{
        pre.then(()=>{
            new Promise(resolve=>{
                setTimeout(()=>{
                    resolve(console.log(nest.color))
                },next.time)
            })
        })
        
    },Promise.resolve().then(()=>fn(arr)))
}

// fun(arr)

console.log(Promise.reject().catch(res=>console.log(res)));