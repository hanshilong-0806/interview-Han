// 实现⼀个 Trim ⼯具类型，⽤于对字符串字⾯量类型进⾏去空格处理。具体的使⽤示例如下所示

type TrimLeft<V extends string> = V extends ` ${infer R}` ? TrimLeft<R> : V;
type TrimRight<V extends string> = V extends `${infer R} ` ? TrimRight<R> : V;

// 1、type TrimRight< ' semlinker ' extends string> = ' semlinker ' extends `${infer R} ` ? TrimRight<' semlinker'> : V;
// 2、type TrimRight< ' semlinker' extends string> = ' semlinker' extends `${infer R} ` ? TrimRight<R> : ' semlinker';
// 3、type TrimLeft<' semlinker' extends string> = ' semlinker' extends ` ${infer R}` ? TrimLeft<'semlinker'> : V;
// 4、type TrimLeft<'semlinker' extends string> = 'semlinker' extends ` ${infer R}` ? TrimLeft<R> : 'semlinker';

type Trim<V extends string> = TrimLeft<TrimRight<V>>;

// 测试⽤例
type Result = Trim<' semlinker '>
//=> 'semlinker'