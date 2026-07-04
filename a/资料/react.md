# 六、react

https://blog.csdn.net/qq_44182284/article/details/116979015

### React Hooks 如何模拟组件的生命周期？

​	模拟 componentDidMount 和 componentDidUpdate，useEffect 依赖不写
​	模拟 componentDidMount，useEffect 依赖 []
​	模拟 componentDidUpdate，useEffect 无依赖，或者依赖 [a, b]
​	模拟 componentWillUnMount，useEffect 返回一个函数

### React Hooks 性能优化？

​	useMomo 缓存数据，useCallback 缓存函数

### 使用 React Hooks 遇到过哪些坑？

​	useState 初始化只初始化一次
​	useEffect 内部不能修改 state
​	useEffect 依赖引用类型会出现死循环

### 说说对React的理解？

​	React，用于构建用户界面的 JavaScript 库，提供了 UI 层面的解决方案，遵循组件设计模式、声明	式编程范式和函数式编程概念，以使前端应用程序更高效，使用虚拟DOM来有效地操作DOM，遵	循从高阶组件到低阶组件的单向数据流,帮助我们将界面成了各个独立的小块，每一个块就是组件，这些组件之间可以组合、嵌套，构成整体页面.

### react 有哪些特性：

​	JSX语法
​	单向数据绑定
​	虚拟DOM
​	声明式编程
​	Component(组件化)

### react 有哪些优势

​	高效灵活
​	声明式的设计，简单使用
​	组件式开发，提高代码复用率
​	单向响应的数据流会比双向绑定的更安全，速度更快

### 什么是JSX

​	JSX 是JavaScript XML的缩写，不是html或xml，基于ECMAScript的一种新特性，一种定义带属性	树结构的语法；

### JSX 的特性

​	自定义组件名首字母大写
​	嵌套；在render函数中return返回的只能包含一个顶层标签，否则也会报错。
​	求值表达式；JSX基本语法规则，遇到HTML标签（以<开头），就用HTML规则解析；遇到代码块（		以{开头），就用JS规则解析
​	驼峰命名
​	class属性需要写成className
​	JSX允许直接在模板插入JS变量。如果这个变量是一个数组，则会展开这个数组的所有成员
​		在JSX中插入用户输入是安全的，默认情况下ReactDOM会在渲染前，转义JSX中的任意		值，渲染前，所有的值都被转化为字符串形式，这能预防XSS攻击。

### 类组件和函数组件之间有什么区别？

##### 	类组件：

​		无论是使用函数或是类来声明一个组件，它决不能修改它自己的 props。
​		所有 React 组件都必须是纯函数，并禁止修改其自身 props。
​		React是单项数据流，父组件改变了属性，那么子组件视图会更新。
​		属性 props是外界传递过来的，状态 state是组件本身的，状态可以在组件中任意修改
​		组件的属性和状态改变都会更新视图。

##### 	函数组件：

​		函数组件接收一个单一的 props 对象并返回了一个React元素
​		函数组件的性能比类组件的性能要高，因为类组件使用的时候要实例化，而函数组件直			接执行函数取返回结果即可。为了提高性能，尽量使用函数组件。

### 说说对 State 和 Props的理解，有什么区别？

#### 	State

​		一个组件的显示形态可以由数据状态和外部参数所决定，而数据状态就是state，一般在 			constructor 中初始化
​		当需要修改里面的值的状态需要通过调用setState来改变，从而达到更新组件内部数据的			作用，并且重新调用组件render方法
​		setState还可以接受第二个参数，它是一个函数，会在setState调用完成并且组件开始重			新渲染时被调用，可以用来监听渲染是否完成

#### 	Props

​		React的核心思想就是组件化思想，页面会被切分成一些独立的、可复用的组件，组件从			概念上看就是一个函数，可以接受一个参数作为输入值，这个参数就是props			，所以可以把props理解为从外部传入组件内部的数据
​		react具有单向数据流的特性，所以他的主要作用是从父组件向子组件中传递数据
​		props除了可以传字符串，数字，还可以传递对象，数组甚至是回调函数
​		在子组件中，props在内部不可变的，如果想要改变它看，只能通过外部组件传入新的			props来重新渲染子组件，否则子组件的props和展示形式不会改变

### 说说对 State 和 Props的相同点

		两者都是 JavaScript 对象
		两者都是用于保存信息
		props 和 state 都能触发渲染更新
	区别
		props 是外部传递给组件的，而 state 是在组件内被组件自己管理的，一般在 			constructor 中初始化
		props 在组件内部是不可修改的，但 state 在组件内部可以进行修改
		state 是多变的、可以修改

### 生命周期 ：

​	旧 ： constructor   初始化 
​	        componentWillMount  即将挂载完成
​	        render   将虚拟DOM转化为真实DOM
​	        componentDidMount  组件挂载完成
​	        componentWillReceiveProps  （更新的props，第一次默认不执行）
​	        shouldComponentUpdate 控制组件更新（组件更新的阀门）
​	        componentWillUpdate 组件即将更新完成
​	        render
​	        componentDidUpdate 组件更新完成
​	        componentWillUnmounnt 组讲即将卸载完成
​	

	新：constructor
	      static getDerivedStateFromProps（props，prevstate）
	      render
	      componentDidMount
	      static getDerivedStateFromProps
	      shouldComponentWillUpdate
	      render
	      get SnapshotBeforeUpdate(perProps,perstate 上一次的props，state（this.props this.state 新的
	      render
	      componentDidUpdate
	      componentwillUnmount
