const address = [
    {
      id: 1,
      name: '北京',
      children:[
        {
          id: 11,
          name: '海淀区',
          children:[
            {
              id: 111,
              name: '中关村'
            },
            {
              id: 112,
              name: '软件园'
            }
          ],
        },
        {
          id: 12,
          name: '朝阳区'
        }
        
      ]
    },
    {
      id: 2,
      name: '河北省'
    }
  ]
  let namea:string=''
  function getNameById(address:any[], id:number):any{
    
    const index=address.findIndex((item: { id: number })=>item.id===id)
    if(index===-1){
        address.forEach((item:any)=>{
            if(item.children){
                 getNameById(item.children,id)
            }
        })
    }
    if(address[index]!==undefined){
        namea=address[index].name
        console.log(namea,11); 
    }

    return namea

  }
  const aa =getNameById(address,111)
  console.log(aa,111);
  