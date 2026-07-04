import axios from "axios"

axios.defaults.baseURL = "http://localhost:3001/han" // 基础路径

// 添加请求拦截器
axios.interceptors.request.use((config: any) => {
    
    // 在发送请求之前做些什么
    // config是请求配置 如果你需要额外配置 config进行修改
    // 把修改好的config返回出去  axios才会使用你修改的配置
    return config
}, (error: any) => {
    // 对错误做些什么
    // 拦截失败触发 
    return Promise.reject(error)
})

// 响应拦截器
axios.interceptors.response.use((response: any) => {
    // 对响应数据做些什么
    return response
}, (error: any) => {
    // 对响应错误做点什么
    // error.response
    return Promise.reject(error)
})

export default axios