# axios 封装

​	1、一般情况，axios的封装我们一般会在src文件夹下创建utils文件夹下的的request.js文件中
​	2、在request.js文件中引入axios,进行封装，baseURL代表后端即服务器的公共地址，timeout表示接口的响应时间，超时退出

![](.\img\axios-封装.png)

3、请求拦截器，在页面登录的时候我们通常情况下会随机生产token,为保障服务器接口的安全性，会要求在进行axios的封装时携带token调用每个接口

![](.\img\axios-请求拦截器.png)

4、创建拦截器，确保能正确的接收接口返回的值。

![](.\img\axios-响应拦截器.png)

5、创建api文件夹 ，在api文件夹下创建接口文件colllect.js，文件中引入src中的request.js文件，创建接口函数，区分get方法和post方法所传入参数的不同

![](C:.\img\axios-api文件夹封装.png)