const ajax={
    get({url,params={},callback}){
        let xhr=new XMLHttpRequest()
        let str=''
        if(params&&Object.keys(data).length>0){
            str+="?"+this.str(data)
        }
        xhr.open('GET',url+str)
        xhr.send()
        xhr.onreadystatechange=()=>{
            if(xhr.readyState===4){
                callback(xhr.responseText)
            }
        }
    },
    post({url,data={},callback,header={'Content-type':'application/json'}}){
         let xhr=new XMLHttpRequest()
         xhr.open('POST',url)
         Object.keys(header).forEach((it)=>{ 
             xhr.setRequestHeader(it,header[it])
          })
        xhr.send(JSON.stringify(data))
        xhr.onreadystatechange=()=>{ 
            if(xhr.readyState===4){
               callback(xhr.responseText)
            }
         }
    },
    str(obj){
         return Object.keys(obj).map((it)=>{ 
             return `${it}=${obj[it]}`
          }).join('&')
    }
}