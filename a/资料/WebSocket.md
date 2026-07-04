webSocket 群聊
 下载 ws 插件
利用  new WebSocket.Server({port:8083})  创建一个 ws 服务器

WsServer.on( ‘connection’，（client 来连接客户端 ）=>{

} ）

 client.on('message',（）=>{}）来接收客户端发送来的消息
通过 JSON.parse(msg.toString()) 来拿到消息

判断 type 消息类型 registry 注册   message 收发消息

注册：往 clients 用户列表中 push 一条 用户信息，并通过  
  client.send（） 将用户信息发送给客户端 
收发消息 将接受到的消息 通过map 方法遍历 用户数据 并给每一个用户发送过去



客户端 ：
const client=new WebSocket("ws://localhost:8083/") 连接服务器
点击注册按钮时 获取到input 输入的用户名及设置的密码，点击消息发送按钮就 获取到输入的消息
 通过 client.send(JSON.stringify({
                type:'registry',
                code:200,
                message:'用户注册',
                user:{username:value,password:'123456'}
            }))
发送给服务器
通过  client.onmessage=function (msg) { 方法接受服务器发送来的数据

         并通过   const msgObj=JSON.parse(msg.data) 拿到数据
            console.log(msgObj);
            // 状态为 "response" 注册成功
        判断    if(msgObj.type==="response"){ 
                username=msgObj.user.username 
                btnSend.disabled=false 并将发送按钮
            }
            // 状态为 "message" 接收消息
            if(msgObj.type==='message'){
                console.log(msgObj);
                context.innerHTML += msgObj.user.username + ':' + msgObj.message + '<br>'
            }
        }
