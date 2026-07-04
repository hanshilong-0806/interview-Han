// 一、使⽤类型别名定义⼀个 EmptyObject 类型，使得该类型只允许空对象赋值：

        // [K in keyof any] 等同于[K in string | number | symbol]，将所有对象属性对应类型设置为never(过滤掉属性，也就是没有了这个属性)。
        type EmptyObject = {
            [K in keyof any]:never
        }
        // 测试⽤例
        const shouldPass: EmptyObject = {}; // 可以正常赋值
        const shouldFail: EmptyObject = { // 将出现编译错误
            // prop: "TS"
        }

// 二、在通过 EmptyObject 类型的测试⽤例检测后，我们来更改以下 takeSomeTypeOnly 函数的类型定义，让它的参数只允许严格SomeType类型的值。具体的使⽤示例如下所示：

        type SomeType = {
            prop: string,
        }
        type SomeType1<T1,T2>={
            [K in keyof T2]: K extends keyof T1 ? T2[K] : never;
        }
        // 更改以下函数的类型定义，让它的参数只允许严格SomeType类型的值
        function takeSomeTypeOnly<T extends SomeType>(x: SomeType1<SomeType,T>) { return x }

        const x={ prop: 'a' }
       const A7= takeSomeTypeOnly(x) // 可以正常调⽤

       const y={ prop: 'a', addditionalProp: 'x' }
        // takeSomeTypeOnly(y) // 将出现编译错误
        console.log(A7);
        