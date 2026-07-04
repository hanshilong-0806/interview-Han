// 、请设计函数function test(init,num){}，调用该函数时,test(3,4)，返回结果为[3,6,9,15]

// function test(init,num){
//     let arr=[]
//     // if(num===0) return arr
//     for (var i = 1; i <= num; i++) {
//         if(i===num){
//             arr.push(init*(i+1))
//         }else{
//             arr.push(init*i)
//         }
        
//     }
//     return arr
// }
// console.log(test(3,4));
// const arr = [1,1,3,6,4,2,8,7,4,3]

// // 方法一： 
//     function one(arr){
//         let set=[...new Set(arr)]
//         return set
//     }
//     console.log(one(arr));
// // 方法二
//     function two(arr){
//         let map=new Map()
//         let newArr=[]
//         arr.forEach((item,index)=>{
//              map.set(item,index)
//         })
//         for (let key of map.keys()) {
//             newArr.push(key)
//         }
//         return newArr
//     }
//     console.log(two(arr));
// // 方法三
//     function three(arr) {
//       let newArr=  arr.reduce((pre,next)=>{
//             if(!pre.find(item=>item===next)){
//                return [...pre,next]
//             }else{
//                 return [...pre]
//             }
//         },[])
//         return newArr
//     }

//     console.log(three(arr));


// console.log(say); 
// say();//
// function say(){
//   console.log('say');
// }
// var say = 'hi';
// console.log(say);//
// say();//

// function formatDate(d) {
//     var year = d.getFullYear(),
//         month = d.getMonth() + 1, 
//         date = d.getDate(), 
//         hour = d.getHours(), 
//         minute = d.getMinutes(), 
//         second = d.getSeconds();
//     month = month < 10 ? '0' + month : month;
//     date = date < 10 ? '0' + date : date;
//     hour = hour < 10 ? '0' + hour : hour;
//     minute = minute < 10 ? '0' + minute:minute;
//     second = second < 10 ? '0' + second:second;
//     return year + '-' + month + '-' + date + ' ' + hour + ':' + minute + ':' + second;
//   }

function Queue(){
    //这里是否需要内容
      this.queue = []
  }
  Queue.prototype.in = function (value){
    //你的代码
    // 先进先出  进入对列
     this.queue.push(value)
      
  }
  Queue.prototype.out = function (){
      //你的代码
     console.log(this.queue.shift());  // 删除先进入的那个
  }
  Queue.prototype.getFirst = function (){
    //你的代码
    console.log(this.queue[0]);  
  }
  Queue.prototype.getAll = function (){
    //你的代码
    console.log(...this.queue);
  }
  const queue = new Queue()
  queue.in('x')
  queue.in('y')
  queue.in('z')
  queue.getFirst()//输出'x'
  queue.getAll()//输出 'x,y,z'
  queue.out()//输出'x'
  queue.getFirst()//输出'y'
  queue.getAll()//输出 'y,z'