let a
let p1 = new Promise((res, rej) => { 
    a = 10; setTimeout(() => { res(1) }, 200)
 })
let p2 = new Promise((res, rej) => {
     a = 20; setTimeout(() => { res(2) }, 200) 
})
let p3 = new Promise((res, rej) => {
     a = 30; setTimeout(() => { rej(3) }, 200)
})
Promise.all([p1, p2, p3]).then(res => {
    console.log(a);
    console.log(res);
    a = 0

}).catch(res => {
    console.log(a);
    console.log(res);
    a = 0

})