function requestData(){
    return new Promise((resolve,reject)=>{
        resolve({data:123})
    })
}

function time (timer,data){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(data)
        },timer)
    })
}

async function handleRequest(){

    return new Promise((resolve,reject)=>{
        requestData().then((res)=>{
            const resData= await time(5000,res.data)
            resolve(resData)
        })
    })

}
handleRequest()