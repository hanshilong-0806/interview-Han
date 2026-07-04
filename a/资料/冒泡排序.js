function maoPao(data){
   for (let i = 0; i < data.length; i++) {
        for (let j = i+1; j < data.length; j++) {
            if(data[j]<data[i]){
                let a=data[j]
                data[j]=data[i]
                data[i]=a
            }
        }
   }
   return data
}

const text = maoPao([7,5,6,3,2,4,1,9,8])
console.log(text);