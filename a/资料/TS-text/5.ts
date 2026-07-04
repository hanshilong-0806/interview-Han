// 定义⼀个⼯具类型 AppendArgument ，为已有的函数类型增加指定类型的参数，新增的参数名是 x ，将作为新函数类型的第⼀个参数。具体的使⽤示例如下所示

// Parameters 的作用是用于获取函数的参数类型
// ReturnType 的作用是用于获取函数的的返回类型
type Fn = (a: number, b: string) => number
type AppendArgument<F extends (...age:any)=>number, A> = (
    x:A,
    ...age:Parameters<F>  //  a: number, b: string

)=> ReturnType<F> //number


type FinalFn = AppendArgument<Fn, boolean>
// (x: boolean, a: number, b: string) => number

type Fn5 = (a: number, b: string) => number
type AppendArgument5<F extends (...age:any[])=>number, A extends any[]> = (
    ...age:[...A,...Parameters<F> ] //  a: number, b: string

)=> ReturnType<F> //number1 


type FinalFn5 = AppendArgument5<Fn, [boolean,string]>


// (x: boolean, a: number, b: string) => number