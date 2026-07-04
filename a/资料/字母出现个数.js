// 有如下字符串数组[12a, 3b, 4c, 6d, 22c]  ，数组中的每一项的最后一位是字母，前面是数字，请计算数组中出现频次最高的字母前面数字的总和。比如上面那题，字母频次最高的是c，数字总和是26

const arr=['22a','3b','4c','5d','6a','3b','4b']
function  setArrNum(arr) {
    const obj={}
    let str=0
    let strName=''
    arr.forEach((item,index)=>{
        let aaa=item.slice(item.length-1)
        if(!obj[aaa]){
            obj[aaa]=1
        }else{
            obj[aaa]=obj[aaa]+1
        }
    })
    for(let k in obj){
        if(obj[k]>str){
            str=obj[k]
            strName=k
        }
        
    }
    return arr.filter(item=> item.slice(item.length-1)===strName).reduce((prev,next)=> prev+ +next.slice(0,next.length-1),0)
     
}
console.log(setArrNum(arr))


function  arrNum(arr) {
    const obj={}
    const objHe={}
    let str=0
    let strName=0
    arr.forEach((item,index)=>{
        let aaa=item.slice(item.length-1)
        let bbb=item.slice(0,item.length-1)
        if(!obj[aaa]){
            obj[aaa]=1
            objHe[aaa+'bbb']=bbb
        }else{
            obj[aaa]=obj[aaa]+1
            objHe[aaa+'bbb']=+objHe[aaa+'bbb']+ +bbb
        }
    })
    for(let k in obj){
        if(obj[k]>str){
            str=obj[k]
            strName=objHe[k+'bbb']
        }
        
    }
    return strName
     
}
console.log(arrNum(arr))
