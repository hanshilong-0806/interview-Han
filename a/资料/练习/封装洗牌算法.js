function xipai(arr) {

    // 数组长度
    let length = arr.length
    
    let index=-1 //随机数
    
    let item='' //随机元素元素
    
    for (let i = length - 1; i >= 0; i--) {
    
        // 获取随机下标
        index = Math.floor(Math.random() * (i + 1));
        // 相应随机元素
        item = arr[index];
        // 随机位置元素和 i 位置互换
        arr[index] = arr[i];
        arr[i] = item;
    
    }
    
    return arr;
}