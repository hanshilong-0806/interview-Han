export  function add(value:number){
    return {
        type:'add',
        data:value
    }
}

export  function addAsync(value:number){
    return (dispatch: (arg0: (value: number) => { type: string; data: number; }, arg1: number) => void):any=>{
        setTimeout(() => {
               return dispatch(add,value)
        }, 0);
    }
}