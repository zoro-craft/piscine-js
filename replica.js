function replica(...objs){
    const newObj = {}
    objs.forEach((obj)=>{
        const objArr = Object.entries(obj)
        objArr.forEach(([k, v])=>{
            if(typeof v === "object"){
                newObj[k] = replica(v)
            }else{
                newObj[k] = v
            }
        })
    })
    return newObj
}

console.log(replica({ a: { b: 1, c: 2 } }, { a: { c: 23 } }), { a: { b: 1, c: 23 } })