function Person (params){
    let arr=[]
    this.paramsFun=function(){
        arr.push(()=>{
            console.log(`this is ${params}`);
            this.next()
        })
        return this
    }
    this.sleepFirst= function(time){
            arr.unshift(()=>{
                setTimeout(()=>{
                    console.log(`sleep before ${time}`);
                    this.next()
                },time)
            })
        return this
    }
   this.sleep= function(time){
        arr.push(()=>{
            setTimeout(()=>{
                console.log(`sleep after ${time}`);
                this.next()
            },time)
            return this
        })
        return this
    }
    this.eat=function(str){
        arr.push(()=>{
               console.log(`eat ${str}`)
               this.next()
        })
        return this
    }
    // 调用数组中的第一项函数
    this.next=function(){
        let fun=arr.shift()  //删除函数第一项并返回删除项
        if(fun){
            fun()   
        }
    }
    this.paramsFun()
    setTimeout(()=>{
        this.next()
    },0)
    return this
};

Person('li').sleep(1000).sleep(2000).sleepFirst(5000).eat('dinner').sleep(1000).eat('food')

