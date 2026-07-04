// call
function a(...params){
    // console.log(this);
}
// a.call({a:1},1,2,3)
// a.apply({a:1},[1,2,3])

function myCall(target,...params){
    // console.log(this,params);
    const funt=this
    // 为了属性不会重复  获取一个单独属性
    const caller=Symbol('caller')
    // 将本来的this添加到传进来要替换this的属性上
    target[caller]=funt
    // 用要替换的属性调用方法并把参数传进去
    const res=target[caller](...params)
    // 删除新添加的属性
    delete target[caller]
    // 抛出原函数的返回值
    return res
}
Function.prototype.myCall=myCall
a.myCall({a:1},1,2,3)



// apply
function b(...params){
    // console.log(this,params);
}
b.apply({a:1},[1,2,3])

function myApply(target,params){
    // console.log(this,params);
    // 拿到调用此方法的原函数
    const funt=this
    // 获取一个不会重复的属性
    const applyer=Symbol('applyer')
    // 将属性添加到传进来要成为this的target上，并赋值为原函数
    target[applyer]=funt
    // 使用target调用原函数
    const res=target[applyer](...params)
    // 删除添加的applyer属性
    delete target[applyer]
    // 抛出原函数的返回值
    return res
}

Function.prototype.myApply=myApply

b.myApply({a:1},[1,2,3])

// bind
//1. 并没有立即执行  而是得到了返回值 返回值就是一个函数 执行这个函数 原函数才会被执行
//2. 参数 : 有两部分组成 1. bind后面的参数  2. 返回的函数的参数
//3. 返回值 返回原函数的返回值 
//4. new 返回的函数的时候  此时的返回值就指向返回函数的实例 (前提是返回的函数的返回值不是引用类型)
//5. 如果是引用类型 就会返回 原函数的返回值
function c(...params){
    console.log(this,params);
    return {
        a:2
    }
}

const cc=c.bind({a:1},1,2,3)
cc(4,5,6)

function myBind(target,params){
    console.log(this,params);
    // 拿到调用此方法的原函数
    const funt=this
    // 返回值是一个函数
    return function(...params2){
        // 将两个参数合并
        const args=[...params,...params2]
        // 判断调用有没有 new
        if(new.target){
            console.log('new了');
            // 用apply修改原函数this并拿到返回值
            const res=funt.apply(target,args)
            // 判断返回值是不是引用类型并且不是null
            if((typeof res==='object'||'function')&&res!==null){
                // 如果是引用类型 就会返回 原函数的返回值
                return res
            }else{
                // 此时的返回值就指向返回函数的实例 
                return this
            }

        }else{
            // 没有new就正常用apply修改原函数的this并把合并的参数传递回去
            console.log('没new');
            return funt.apply(target,args)
        }

    }
}

Function.prototype.myBind=myBind
const ccc=c.myBind({a:1},[1,2,3])
console.log(ccc);
let cccc=new ccc(4,5,6)
console.log(cccc);