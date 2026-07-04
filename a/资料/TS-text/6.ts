// 定义⼀个 NativeFlat ⼯具类型，⽀持把数组类型拍平（扁平化）。具体的使⽤示例如下所示

// Infer 关键字用于条件中的类型推导。
// infer P 相当于声明一个类型变量，这个变量的类型取决于传入的泛型 T，在之前的时候 extends 右边的类型是写死的，但是在这里通过 infer P 来代替写死的类型，并且具体的类型取决于传入的泛型。

// T 是否在 P[] 中存在？ P 是否在 any[] 存在？ 调用自身 ：返回 P ： 返回 never 相当于过滤了此属性
// ['a'] 是否在['a'], ['b', 'c'], ['d']中存在？['a']是否在['a'], ['b', 'c'], ['d']中存在？调用自身 NaiveFlat<['a']>
// a  是否在 a 中存在？ a 是否在 ['a'], ['b', 'c'], ['d'] 中存在？不存在：返回a

// 方法一
// type NaiveFlat<T extends any[]> =  T extends (infer P)[] ? P extends any[] ? NaiveFlat<P> : P : never;

// 方法二
type NaiveFlat<T extends any[]> = {
    [P in keyof T]:T[P] extends any[]? T[P][number] :T[P]
}[number]

type NaiveResult = NaiveFlat<[['a'], ['b', 'c'], ['d']]>
// NaiveResult的结果： "a" | "b" | "c" | "d"
const A6:NaiveResult='d'


// 方法一
// type DeepFlat<T extends any[]> = T extends (infer P)[] ? P extends any[] ? DeepFlat<P>:P :never

// 方法二
type DeepFlat<T extends any[]> ={
    [P in keyof T]:T[P] extends any[]? DeepFlat<T[P]> :T[P]
}[number]
type Deep = [['a'], ['b', 'c'], [['d']], [[[['e']]]]];
type DeepTestResult = DeepFlat<Deep> 
// DeepTestResult: "a" | "b" | "c" | "d" | "e"

const B6:DeepTestResult='e'

// 1、第一次得到的P被推断出的类型为 ["a"] | [["b", "c"]] | ["d"]，满足约束;

// 2、走到P是否约束any[]，此时还满足还存在数组情况， 因此继续递归传入 P；

// 3、第二次infer P推导出P的类型为 "a" | ["b", "c"] | "d"，再次约束，此时在extends条件语句中，联合类型为裸类型时，会被分发，先走'a'逻辑，不满足与any[]返回'a'；

// 4、走完'a'就走到['b', 'c']，即满足any[]继续递归，返回得到 =>‘a’ | ‘b’ | ‘c’；

// 5、最后走'd',最终得到 => ‘a’ | ‘b’ | ‘c’ | ‘d’。
