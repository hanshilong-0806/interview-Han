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



