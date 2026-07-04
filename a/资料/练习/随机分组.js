// 随机数
function num(length){
   return Math.floor(Math.random() * (length));
}

function xipai(arr) {
  
    // 数组长度
    let length = arr.length
    
    let index=-1 //随机数
    
    let itemname='' //随机元素元素

    let newArr=[] //暂时组

    let itemObj={}  //已分好组

    let n=1 //组数

    for (let i = 0; i <arr.length; i++) {
        //传入数组长度 获取到随机下标
        index = num(arr.length)
        // 相应随机元素
        itemname = arr[index];

        if(itemObj['第1组']){
           
            let name
            Object.keys(itemObj).map(item=>{

                return name=itemObj[item].find(item=>item==itemname)
            })
            let name1=newArr.find(item=>item===itemname)
            console.log(name,name1);
            if(name||name1){
                console.log(555);

                i-=1

            }else{
                newArr.push(itemname)
                if(newArr.length>=5){
                    itemObj[`第${n}组`]=newArr
                    newArr=[]
                    n+=1
                }
            }
        }else{
           
            let name=newArr.find(item=>item===itemname)
          
            if(name){
                
                i-=1
            }else{
                newArr.push(itemname)
                if(newArr.length>=5){
                    itemObj[`第${n}组`]=newArr
                    newArr=[]
                    n+=1
                }
            }
        }
    
    }

    if(newArr.length!==0){
   
        itemObj[`第${n}组`]=newArr
    }
    
    return itemObj;
}

let namearr = [1,2,3,4,5,6,7,8,9,10]

let zu=xipai(namearr)
console.log(zu);


