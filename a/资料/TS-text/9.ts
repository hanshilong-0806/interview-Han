// 定义⼀个 JoinStrArray ⼯具类型，⽤于根据指定的 Separator 分隔符，对字符串数组类型进⾏拼接。具体的使⽤示例如下所示：
type JoinStrArray<Arr extends string[], Separator extends string, Result extends string = ""> = Arr extends [infer A,...infer B]?`${A extends string?A:''}${B extends [string,...string[]]?`${Separator}${JoinStrArray<B,Separator>}`:''}`: ''

// 1、Arr => ["Sem", "Lolo", "Kaquko"]
// 2、Separator => ","   " "  "*"
// 3、[infer A,...infer B] => [ "Sem" , ["Lolo", "Kaquko"] ]
// 4、${A extends string ? A : ''}=> "Sem" extends string ? "Sem" :'' => "Sem"
// 5、${Separator} => ",| |*"
// 6、${B extends [string,...string[]]?JoinStrArray<B,Separator> => 
// 7、${["Lolo", "Kaquko"] extends [string,...string[]] ? JoinStrArray <["Lolo", "Kaquko"], ",| |*"> 递归调用自身知道B为空

type Names = ["Sem", "Lolo", "Kaquko"]
type NamesComma = JoinStrArray<Names, ","> // "Sem,Lolo,Kaquko"
type NamesSpace = JoinStrArray<Names, " "> // "Sem Lolo Kaquko"
type NamesStars = JoinStrArray<Names, "*"> // "Sem*Lolo*Kaquko"
type NamesStars1 = JoinStrArray<Names, "-"> // "Sem-Lolo-Kaquko"