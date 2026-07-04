let set=new Set([1,2,3,1,'2',3,NaN,NaN,{a:1},{a:1}])
let obj={a:2}
set.add(obj)
let obj1={...obj}
set.add(obj1)
set.delete(2)
// set.forEach((item=>{console.log(item);}));

let weakSet=new WeakSet();
weakSet.add({a:1})
console.log(weakSet);

setTimeout(()=>{
    console.log('111');
},0)

let promise=new Promise((resolve)=>{
    console.log('222');
    resolve('222')
}).then(res=>{
    console.log('333');
})

console.log('444');