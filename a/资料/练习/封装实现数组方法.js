console.log(Array.isArray([1,2]));
let a=[1,2,3].map((item,index)=>{return {item}})
// console.log(a);

function myMap(fn){
   const resolve=[]
    for(let i=0 ;i<this.length;i++){
       resolve.push(fn(this[i],i))
    }
    return resolve
}
Array.prototype.myMap=myMap
let b=[4,5,6].myMap((item,index)=>{return {item}})
// console.log(b);

// filter
let c=[1,2,3].filter((item,index)=>{return  item>1 })
// console.log('c',c);

function myFilter(fn){
    const resolve=[]
    for(let i=0;i<this.length;i++){
        if(fn(this[i],i)){
            resolve.push(this[i])
        }
        
    }
    return resolve
}
Array.prototype.myFilter=myFilter
let d=[1,2,3].myFilter((item,index)=>{return  item>1 })
// console.log('d',d);

// some
let e=[4,5,6].some((item,index)=>{return item>5})
// console.log('e',e);

function mySome(fn){
    for(let i=0;i<this.length;i++){
        if(fn(this[i],i)){
            return true
        }
    }
    return false

}
Array.prototype.mySome=mySome
let f=[4,5,6].mySome((item,index)=>{return item>5})
// console.log('f',f);

// every
let g=[4,5,6].every((item,index)=>{return item>5})
// console.log('g',g);

function myEvery(fn){
    for(let i=0;i<this.length;i++){
        if(!fn(this[i],i)){
            return false
        }
    }
    return true

}
Array.prototype.myEvery=myEvery
let h=[4,5,6].myEvery((item,index)=>{return item>5})
// console.log('h',h);

// find
let i=[4,5,6].find((item,index)=>{return item>40})
// console.log('i',i);

function myFind(fn){
    for(let i=0;i<this.length;i++){
        if(fn(this[i],i)){
            return this[i]
        }
    }
    return undefined

}
Array.prototype.myFind=myFind
let j=[4,5,6].myFind((item,index)=>{return item>40})
// console.log('j',j);

// findIndex
let k=[4,5,6].findIndex((item,index)=>{return item>4})
// console.log('k',k);

function myFindIndex(fn){
    for(let i=0;i<this.length;i++){
        if(fn(this[i],i)){
            return i
        }
    }
    return -1

}
Array.prototype.myFindIndex=myFindIndex
let l=[4,5,6].myFindIndex((item,index)=>{return item>4})
// console.log('l',l);

const isType = type => target => `[object ${type}]` === Object.prototype.toString.call(target)
    const isArray = isType('Array')
    function myFlat(){
    let arr = []
       for (let i = 0; i < this.length; i++) {
          if(isArray(this[i])){
                // console.log(this[i]);
                
                arr.push(...this[i].myFlat())
            }else{
                arr.push(this[i])
            }
            }
            // console.log(arr);
            return arr
        }
        Array.prototype.myFlat = myFlat
        const arr = [1,2,3,4,5,[6,7,[8,9]]]
        // const arr1 = arr.flat()
        const arr1 = arr.myFlat()
        // console.log(arr1);


        function add(a){
            return (b)=>{
                return (c)=>{
                    return a+b+c
                }
            }
        }
        let ddd=add(1)(2)(3)
        // console.log(ddd);

        function beforeCurry(a,b,c,d,e){
            return a+b+c+d+e
        }

        function curry(fn){
            console.log(fn.length);
        }
        const afterCurry=curry(beforeCurry)
        