function requestPromise() {
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{;
            resolve({
                data:'data'
            })
        },1000)
    })
}


function handleRequest(callback,timer){
    let result=null
    return new Promise((resolve)=>{
        callback().then(res=>{
            result=res
        })
        setTimeout(() => {
            resolve(result)
        }, timer);
    })
}

handleRequest(requestPromise,3000).then(res=>{
    console.log(res);
})