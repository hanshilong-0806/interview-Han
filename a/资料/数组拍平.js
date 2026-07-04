function selfFalt (deep=1){
    let arr = this

   return arr.reduce((prev,next)=>{
        if(Array.isArray(next)){
            // console.log(next);
           return [...prev,...selfFalt.call(next,deep-1)]
        }else{
            // console.log(prev);
            return [...prev,next]
        }
    },[])

}


Array.prototype.selfFalt=selfFalt

const newArr=[1,2,3,[4,5,[6,7,[8,9],10],11],12].selfFalt(3)
// console.log(newArr,'newArr');

const arr=['hi',['hello',1],2,[3,[4,[5]]]]

function flat(arr) {
    return arr.reduce((pre,next)=>{
        if(Array.isArray(next)){
            return pre.concat([...flat(next)] )
        }else{
            return pre.concat([next])
        }
    },[])
}

console.log(flat(arr));


const arrs=[1,2,3]
console.log(arrs.concat([4,5,6]));