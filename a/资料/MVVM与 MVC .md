# 九、mvvm 和 和  mvc 区别是什么？

MVC 是 Model  -View  Controller  即模型-视图- 控制器 的简写  。。
Model  指的是后端传递的数据。View 指的是所看到的页面。
 Controller 指的是页面的业务逻辑。
使用 MVC 的目的就是将 Model  和 View   的代码分离。MVC 是单向通信。也就是 View 跟
Model，必须通过 Controller 来承上启下。也就搞成Controller

MVVM 即 Model -View -ViewModel 模型- 视图-视图模型的简写。。
Model  和 View  指的意思和 MVC 中的 Model  和View   意思一样
 ViewModel  是 mvvm 模式的核心，它是连接 view 和 model 的桥梁。
它有两个方向：
	一是将后端传递的数据 Model  转化成所看到的页面 (View)  。
	       实现的方式是：数据绑定。
	二是将所看到的页面 视图(View) 转化成后端的数据 (Model)，。
	      实现的方式是：DOM 事件监听。
	这两个方向都实现的，我们称之为数据的双向绑定。



MVVM 并不是 VM 完全取代了C，只是在MVC的基础上增加了一层VM，弱化了C的概念，ViewModel抽离了 Controller  中展示的业务逻辑，而不是替代 Controller，其它视图操作业务等还是应该放在 Controller 中实现。
解决了 MVC 中大量的 DOM 操作使页面渲染性能降低，加载速度变慢，影响用户体验
 MVVM 实现了业务逻辑组件的重用，使开发更高效，结构更清晰，增加代码的复用性