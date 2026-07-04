    function  myMap(arr,k) {
        let map=new Map()
        for (let i = 0; i < arr.length; i++) {
            for (let j = i+1; j < arr.length; j++) {
                if(arr[i]+arr[j]===k){
                    map.set(arr[i],arr[j])
                }
            }
        }
        console.log(map.size);
        return map
    }
    let arr =[1,2,3,4,5,6,7,8,9]
    let res= myMap(arr,9)
    console.log(res);


    