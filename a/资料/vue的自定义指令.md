# vue自定义指令

## vue2 自定义指令：

### 全局：

```js
// main.js中  vue实例点directive
Vue.directive('autoFcs',{
  // 钩子函数，被绑定元素插入父节点时调用 (父节点存在即可调用，不必存在于 document 中)。
  inserted(el){
    el.focus()
    console.log( 'inserted' );
  },
  // 只调用一次，指令第一次绑定到元素时调用，用这个钩子函数可以定义一个在绑定时执行一次的初始化动作。
  bind(){
    console.log( 'bind' );
  },
  // 所在组件的 VNode 更新时调用，但是可能发生在其孩子的 VNode 更新之前。
  // 指令的值可能发生了改变也可能没有。但是你可以通过比较更新前后的值来忽略不必要的模板更新 
  update(){
    console.log( 'update' );
  },
  // 所在组件的 VNode 及其孩子的 VNode 全部更新时调用。
  componentUpdated(){
    console.log( 'componentUpdated' );
  },
  // 只调用一次，指令与元素解绑时调用。
  unbind(){
    console.log( 'unbind' );
  }
```

### 组件内（局部）：

```js
export default {
  data () {
    return {
      
  }  
  directives:{
    // 自定义指令的名字
    autoFocus:{
      // 钩子函数，被绑定元素插入父节点时调用 (父节点存在即可调用，不必存在于 document 中)。
      inserted(el){
        el.focus()
        console.log( 'inserted' );
      },
      // 只调用一次，指令第一次绑定到元素时调用，用这个钩子函数可以定义一个在绑定时执行一次的初始化动作。
      bind(){
        console.log( 'bind' );
      },
      // 所在组件的 VNode 更新时调用，但是可能发生在其孩子的 VNode 更新之前。
      // 指令的值可能发生了改变也可能没有。但是你可以通过比较更新前后的值来忽略不必要的模板更新 
      update(){
        console.log( 'update' );
      },
      // 所在组件的 VNode 及其孩子的 VNode 全部更新时调用。
      componentUpdated(){
        console.log( 'componentUpdated' );
      },
      // 只调用一次，指令与元素解绑时调用。
      unbind(){
        console.log( 'unbind' );
      }
      
    }
  },

  },
```



### vue2自定义指令有五个生命周期（也叫钩子函数）bind,inserted,update,componentUpdated,unbind

	1、bind:只调用一次，指令第一次绑定到元素时调用，用这个钩子函数可以定义一个绑定时执行一次的初始化动作。
	
	2、inserted:被绑定元素插入父节点时调用（父节点存在即可调用，不必存在于document中）。
	
	3、update:被绑定于元素所在的模板更新时调用，而无论绑定值是否变化。通过比较更新前后的绑定值，可以忽略不必要的模板更新。
	
	4、componentUpdated:被绑定元素所在模板完成一次更新周期时调用。
## vue3 自定义指令：

全局：

```js
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/index'

let app=createApp(App).use(router).directive('focus',{
    mounted: (el) =>{
        console.log(el);
        el.value='Hello123'
        el.focus()
    }
}).directive('debounce',{
    created(el, binding) {
        // el.addEventListener('click', () => {
        //   if (!el.disabled) {
        //     el.disabled = true
        //     setTimeout(() => {
        //       el.disabled = false
        //     }, binding.value || 3 * 1000)
        //   }
        // })
        el.addEventListener
        
        
      }
}).mount('#app')

```

### 组件内（局部）

```
const focus = {
  mounted: (el) => el.focus()
}

export default {
  directives: {
    // 在模板中启用 v-focus
    focus
  }
}
```



###  vue3自定义指令的生命周期

    
     // 在绑定元素的 attribute 前
    // 或事件监听器应用前调用
     created(el, binding, vnode, prevVnode) {
     // 下面会介绍各个参数的细节
     },
    // 在元素被插入到 DOM 前调用
     beforeMount(el, binding, vnode, prevVnode) {},
    // 在绑定元素的父组件
    // 及他自己的所有子节点都挂载完成后调用
      mounted(el, binding, vnode, prevVnode) {},
     // 绑定元素的父组件更新前调用
     beforeUpdate(el, binding, vnode, prevVnode) {},
    // 在绑定元素的父组件
    // 及他自己的所有子节点都更新后调用
    updated(el, binding, vnode, prevVnode) {},
    // 绑定元素的父组件卸载前调用
     beforeUnmount(el, binding, vnode, prevVnode) {},
    // 绑定元素的父组件卸载后调用
    unmounted(el, binding, vnode, prevVnode) {}

## 自定义指令使用场景：

#### 1.防抖

```js
   /**
   N秒内只触发一次，如果N秒内再次触发则重新计算时间；
   * @description Vue自定义指令
   * @param argment[0] {type: String}
   * @param argment[1] {type: Object} 在绑定组件中的各个生命周期中书写业务，这里使用inserted(){}
   */
  Vue.directive('shake', {
    /**
     * @description () 在Dom父组件被挂载前的钩子函数中使用
     * @param el {type: Object}绑定元素的节点
     * @param binding {type: 所有合法的JS表达式}
     * */
    inserted(el, binding) {
      let timerA = null;
      el.addEventListener(
        'click',
        () => {
          if (timerA) clearTimeout(timerA);
          timerA = setTimeout(() => {
            binding.value();
          }, 400);
        },
        false
      );
    },
  });
```

#### 2.节流

```js
  /**
   *@description 节流 特定时间内一定会触发一次
   * */
  Vue.directive('throttling', {
    inserted(el, binding) {
      let timerB = null;
      el.addEventListener('click', () => {
       if (!timeOut){ //是否存在定时器
        	timerB = setTimeout(() => {
          		clearTimeout(timerB);
          		binding.value();
        	}, 2000);
    	}
    },
  });
```

#### 3、 输入框自动聚焦

```js
// 注册一个全局自定义指令 `v-focus`
Vue.directive('focus', {
  // 当被绑定的元素插入到 DOM 中时
  inserted: function (el) {
    // 聚焦元素
    el.focus()
  }
})
<input v-focus>

```

