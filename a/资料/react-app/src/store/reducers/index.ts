const initState={n:0}

export default function reducer (prevState=initState,action:{type:string,data:any}){
    let{type,data}=action
    if(type==='add'){
        return {n:prevState.n+data}
    }
    return prevState
}