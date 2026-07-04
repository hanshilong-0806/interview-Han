function  quChong(data){
    
    return data.reduce((prev,next)=>{
        if(prev.find(item=>item===next)){
            return [...prev]
        }else{
            return [...prev,next]
        }
    },[])

}
class Stack {
    constructor (){
        this.data=[]
    }
    // 取栈的顶部元素
    peek (){
        return this.data[this.data.length-1]
    }
    // 入栈
    push(val){
        return this.data.push(val)
    }
     // 出栈 先入后出 后入先出
     pop(){
        return this.data.pop() //删除数组的最后一个元素：
    }
    getData(){
        return this.data
    }
}
function firstNum(data){
    const arr=[]
    // const stack=new Stack()
    // console.log(stack.getData());

    // for (let i = 0; i < data.length; i++) {
    //     if(stack.getData().find(item=>item===data[i])){
    //         return data[i]
    //     }else{
    //         stack.push(data[i])
    //     }
    // }
    for (let i = 0; i < data.length; i++) {
        if(arr.find(item=>item===data[i])){
            return data[i]
        }else{
            arr.push(adta[i])
        }
    }
}

let text=quChong([1,2,3,4,5,6,1,2,35,6,4,5,6,2,3,7,8,9])
// console.log(text);
let text1=firstNum([1,2,,1,2,3,4,5,4,2,6,1,2,35,6,4,5,6,2,3,7,8,9])
console.log(text1);