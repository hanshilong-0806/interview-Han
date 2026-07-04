import WebSocket from "ws";

// 创建一个 ws 服务器 等待客户连接
const WsServer= new WebSocket.Server({port:8083})//利用 new WebSocket.Server() 方法 传入 {port:8083} 端口号 快速完成服务器

// 制定规则：
    // 客户端发送 { type：消息的类型 ， code： 状态码，message：消息内容， user：用户信息 }
    // 服务器发送 { type：消息的类型 ， code： 状态码，message：消息内容， user：用户信息 }

// 用户列表
const clients:any[]=[]

// 利用 wsServer 连接客户端
WsServer.on("connection",(client)=>{ // client : 连接
    // 客户端连接上就会打印：
    console.log('有客到：'); 
    // 接受到客户端发送的信息
    client.on('message',(msg)=>{
    const msgObj=JSON.parse(msg.toString())
    let {type,code,message,user:{username,password}}=msgObj
        // 注册
        if(type==='registry'){
            // 添加到用户列表
            clients.push({username,client})
            client.send(JSON.stringify({
                type:'response',
                code:200,
                message:'注册成功',
                user:{username,client}
            }))
        }
        if(type==='message'){
            // 收发消息 将客户端发送来的信息发送给每一个用户
            clients.map(item=>item.client.send(JSON.stringify(msgObj)))

        }
    })

    // 断开连接  client.on('close',()=>{})
    client.on('close',()=>{
        console.log('一路走好！');
    })
    
    
    // 接收到客户端发送的消息 client.on('message',()=>{})
    // client.on("message",(msg)=>{ 
    //     console.log('接收到：',JSON.parse(msg.toString()));
    //     // 接收成功，向客户端发送信息
    //     client.send(JSON.stringify({msg:'接收到了信息',code:200})) 
    // })

})
