// 本道题我们希望参数 a 和 b 的类型都是⼀致的，即 a 和 b 同时为 number 或
// string 类型。当它们的类型不⼀致的值，TS 类型检查器能⾃动提示对应的错误信息。


// 函数重载其实就是： 多个函数函数名相同，函数的参数类型,顺序,个数不同。注意函数重载与返回值类型无关。ts的函数重载比较鸡肋，最终函数逻辑的实现还是在一个函数体内去判断它的参数类型，然后做相应的操作。ts重载的作用，感觉只是多了一个参数校验的功能。也就是说在进行函数调用的时候，会对参数进行检查，只有传入的参数类型，顺序，个数与定义的重载函数的参数相同，才能调用成功，否则报错。返回值类型不会进行校验（函数重载与返回值类型无关）

// 利用函数重载来规定 a 和 b 的类型相同，不相同就报错

function f(a: string, b: string): string;
function f(a: number, b: number): number;
function f(a: string | number, b: string | number) {
    if (typeof a === 'string') {
        return a + ':' + b; // no error but b can be number!
    } else {
        return (a + +b); // error as b can be number | string
    }
}
    f(2, 3); // Ok
    f('1', 'a'); // Error
    f(1, 2); // Error
    f('a', 'b') // Ok

    console.log(f('1', 'a'));
    