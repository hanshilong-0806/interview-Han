// 定义 NonEmptyArray ⼯具类型，⽤于确保数据⾮空数组

// 方法一
// [T] 数组中只能有一个元素， ...T[] 将剩下的多个元素赋值进去(K是元组成员必须全部具有或全部不具有名称)
// type NonEmptyArray<T> =[K:T,...K:T[]]

// 方法二
// [T] 数组中只能有一个元素， ...T[] 将剩下的多个元素赋值进去
type NonEmptyArray<T> =[T,...T[]] 

const a: NonEmptyArray<string> = ['1'] // 将出现编译错误
const b: NonEmptyArray<string> = ['Hello TS'] // ⾮空数据，正常使⽤
const c: NonEmptyArray<number> = [1,2,3,4] // ⾮空数据，正常使⽤
const d: NonEmptyArray<string> = ['1','1'] // 将出现编译错误
