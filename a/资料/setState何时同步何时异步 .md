#   七、setState 的同步异步问题 在react中  何时同步何时异步？（高薪常问）

1. setState 本身是一个同步方法   在通过 addeventListener 添加dom中的原生事件 中 和 setTimeout 中 setState  执行的过程和代码都是同步的，

而在react中 因为 react中的onClick onChange 等react自定义的合成事件 和生命周期等 钩子函数中因为 调用顺序在更新之前，导致在合成事件和钩子函数中没法立马 拿 到 更 新 后 的 值 ，从而 形 式 了 所 谓 的 “ 异 步表现形式 ”， 当 然 可 以 通 过 传入 第 二 个 参 数  callback 回调函数 拿到更新之后的最新结果

2. setState 的批量更新优化也是建立在（react合成事件和钩子函数 ）等“异步”表现形式 之上的，
如果在合成事件和钩子函数 中如果对同一个值进行多次 setState ，setState 的批量更新策略会对其进行覆盖，取最后一次的setState 执行，如果是同时 多个不同的值 进行 setState，更新的时候会对其进行合并 批量更新。
在原生事件和 setTimeout 中 同步执行时 不会批量更新，




