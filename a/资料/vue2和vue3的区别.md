# vue2和vue3的区别

### 一、vue2和vue3双向数据绑定原理不同

   vue2的双向数据绑定是利用 ES5的 Object.definePropert() 对数据进行监听，具有一定的局限性。
   不能监听数组，不能监听整个对象，只能对对象的属性进行监听。
  vue2中监听数组 是在底层将数组的方法进行了重写。而监听数组下标是在类的 prototype 上$set(数据源，下标，值) 方法进行监听
  vue3 使用了 es6的新特性  proxy 取代了 Object.definePropert()  proxy 可以监听整个对象和数组

### 二、vue2和vue3定义数据变量和方法不同

​     vue2 中数据是存放在 data中，方法存放在methods 中
​     vue3 是数据和方法是直接定义在 setup 中的，然后setup将定义的数据和方法return出来，如果是ts 直接在script标签中定义 数据 和方法就行

### 三、vue3中新加入了ts的支持

### 四、vue2和vue3 组件	中根节点的不同

​      vue2 只能有一个根节点，vue3组件中可以存在多个根节点

### 五、引入并使用组件的方法不同

​     vue2 : 引入组件需要先在  components:{HelloWorld} 中挂载才能 使用
​     vue3 : 直接引入 就可以 使用

### 六、vue2和vue3的生命周期不同

​     vue3中将 vue2中的 created 以及 beforeCreate 生命周期 和 mounted 和 7进行了合并
​     并且在vue3中 生命周期是在vue2 生命周期前面加了个on 比如  onBeforeMount onMounted onBeforeUpdate onUpdated 并且是以函数形式传入一个回调来执行

### 七、v-if 和 v-for的优先级

​    vue2 中  v-for 优先于 v-if 
​    vue3  v-if 优先于 v-for 生效    （vue中会给我们报警告：意思就是：属性“index”在渲染期间被访问，但				未在实例上定义(v-if先进行判断，但是这时候v-for还没有渲染，				所以index是找不到的)）

### 八、打包不同

​    vue2 webpack 打包  vue3 使用 Vite（基于rollup ）进行 打包	

### 九、vue2 是new Vue实例传入一个对象进行配置 {el：根标签，template：App组件} Vue3 是 createApp(传入App组件).mount('#app') 传入页面根标签