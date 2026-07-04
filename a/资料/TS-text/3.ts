// 在 掌握 TS 这些⼯具类型，让你开发事半功倍 这篇⽂章中，阿宝哥介绍了 TS 内置的⼯具类
// 型： Partial<T> ，它的作⽤是将某个类型⾥的属性全部变为可选项 ? 。
interface Todo {
    title: string;
    description: string;
    }
    function updateTodo(todo: Todo, fieldsToUpdate: Partial<Todo>) {
    return { ...todo, ...fieldsToUpdate };
    }
    // lib.es5.d.ts
    // type Partial<T> = {
    // [P in keyof T]?: T[P];
    // };

// 一、 那么如何定义⼀个 SetOptional ⼯具类型，⽀持把给定的 keys 对应的属性变成可选
//      的？对应的使⽤示例如下所示：

// 1、使用 Omit 工具类型(过滤)，可以很方便地过滤掉对象类型中不需要的属性。
//    Omit<T,K> === Omit<Foo, 'a'| 'b'> ==== { c: boolean } 将 a 和 b 过滤出去只剩下 c
// 2、使用 Pick 工具类型(提取)，可以很方便地过提取出来类型中的属性组成一个新的类型。
//    Pick<T, K> === Pick<Foo, 'a' | 'b'> === { a: number, b?: string } => 将 a 和 b 提取出来形成一个新的类型
// 3、使用 Partial 工具类型(变成可选)，将类型中的属性变成可选属性。
//    Partial<Pick<T, K>> === Partial<{a: number, b?: string}> === {a?: number, b?: string}
// 4、最后合并得到的属性
//    {c:boolean} & {a?: number, b?: string} ==={a?: number, b?: string,   c:boolean}

        // 方法一
            // type SetOptional<T,K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

// 1、Exclude<keyof T,K> 排除T类型中的K属性
// 2、Extract<keyof T,K> 摘取T类型中的K属性
        // 方法二
            type SetOptional<T,K extends keyof T> = {
                [P in Exclude<keyof T,K>]-?:T[P]
            }&{
                [P in Extract<keyof T,K>]?:T[P]
            }
                type Foo = {
                    a: number;
                    b?: string;
                    c: boolean;
                    }
                
            // 测试⽤例
            type SomeOptional = SetOptional<Foo, 'a' | 'b'>;
            // type SomeOptional = {
            // a?: number; // 该属性已变成可选的
            // b?: string; // 保持不变
            // c: boolean;
            // }
            const obj:SomeOptional={
                a:111,
                b:'111',
                c:true
            }

// 二、 在实现 SetOptional ⼯具类型之后，如果你感兴趣，可以继续实现 SetRequired ⼯具类型，利⽤它可以把指定的 keys 对应的属性变成必填的。对应的使⽤示例如下所示：
//    使用 Required 工具类型(变成必填属性)，将类型中的属性变成必填属性。
//    Partial<Pick<T, K>> === Partial<{a?: number, b?: string}> === {a: number, b: string}

        // 方法一
            // type SetRequired<T,K extends keyof T>= Omit<T,K> & Required<Pick<T,K>>
        
        // 方法二
            type SetRequired<T,K extends keyof T>= {
                [P in Extract<keyof T,K>]-?:T[P]
            }&{
                [P in Exclude<keyof T,K>]?:T[P]
            }
            type Foo1 = {
                a?: number;
                b: string;
                c?: boolean;
                }
                // 测试⽤例
                type SomeRequired = SetRequired<Foo, 'a' | 'c'>;
                // type SomeRequired = {
                // a?: number;
                // b: string; // 保持不变
                // c: boolean; // 该属性已变成必填
                // }

            const obj1:SomeRequired ={
                a:111,
                b:'111',
                c:true
            }