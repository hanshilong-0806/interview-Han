// Pick<T, K extends keyof T> 的作⽤是将某个类型中的⼦属性挑出来，变成包含这个类型部分属性的⼦类型
// 使用 Pick 工具类型(提取)，可以提取出来类型中的属性组成一个新的类型。
interface Todo {
    title: string;
    description: string;
    completed: boolean;
}
type TodoPreview = Pick<Todo, "title" | "completed">;
const todo: TodoPreview = {
    title: "Clean room",
    completed: false
};


// 那么如何定义⼀个 ConditionalPick ⼯具类型，⽀持根据指定的 Condition 条件来
// ⽣成新的类型，对应的使⽤示例如下
// as 类型断言, 告诉编辑器属性的类型 
// never在 TS编译器中，会默认认为这是个用不存在的类型，也相当于没有这个 K会被过滤，对应值则是 V[K] 获取。
type ConditionalPick<T,K >= {
    [P in keyof T as T[P] extends K ? P : never] :T[P]
}
interface Example {
    a: string;
    b: string | number;
    c: () => void;
    d: {};
    }
// 测试⽤例：
type StringKeysOnly = ConditionalPick<Example, string>;
//=> {a: string}

const obj2:StringKeysOnly={
    a:'aaa',
    // b:1111,
    // c:()=>{},
    // d:{}
}