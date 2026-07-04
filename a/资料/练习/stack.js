class Stack{
    constructor(){
        this.data=[]
    }
    // 入栈
    push(val){
        this.data.push(val)
    }
    // 出栈 先入后出 后入先出
    pop(){
        return this.data.pop()
    }
    // 栈的大小（数组的长度）
    size(){
        return this.data.length
    }
    // 是否为空站
    isEmpty(){
        return this.data.length===0
    }
    // 取栈的顶元素
    peek(){
        return this.data[this.data.length-1]
    }
    // 清空栈
    clear(){
        this.data=[]
    }
    // 打印栈
    print(){
        return this.data.toString()
    }
}

const text='({[]}[])'
function isValid(text){
    // 初始化栈
    let stack=new Stack()

    for (let i = 0; i < text.length; i++) {
        // 判断如果是({[就入栈
        if(text[i]==='('||text[i]==='{'||text[i]==='['){
            stack.push(text[i])
            // 如果是)}] 判断栈内的顶元素是不是对应的括号 是对应的就出栈
        }else if(text[i]===')'&& stack.peek()==='('||text[i]==='}'&& stack.peek()==='{'||text[i]===']'&& stack.peek()==='['){
            stack.pop()
            // 不是对应的return false
        }else{
            return false
        }
        
    }
    // 最后都判断完之后 判断当前栈是不是空的
    return stack.isEmpty()
}

const aa=isValid(text)
console.log(aa);

