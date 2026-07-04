// 第一题

// Error（TS 编译器版本：v4.4.2）
// Type '{ id: number; kind: string; }' is not assignable to type 'T'.
// '{ id: number; kind: string; }' is assignable to the constraint of type 'T',
// but 'T' could be instantiated with a different subtype of constraint 'User'.

// 错误原因：泛型 T 只是约束于User类型，并不是局限于 User类型，所以返回结果 应该还需要接收其他类型变量。

type User = {
    id: number;
    kind: string;
    };
    // T 类型兼容 User类型
function makeCustomer<T extends User>(u: T):T{
    return {
        ...u,  
        id: u.id,
        kind: 'customer'
    }
}
// 返回值类型修改为 User类型
function makeCustomer1<T extends User>(u: T):User{
    return { 
        id: u.id,
        kind: 'customer'
    }
}



