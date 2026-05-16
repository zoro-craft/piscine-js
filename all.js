function all(obj){
let resolvedObj = {}
let objArr = Object.entries(obj)
if(objArr.length === 0){
    return Promise.resolve(obj)
}
return new Promise((resolve, reject)=>{
    let count = 0
    objArr.forEach(([key, value])=>{
        Promise.resolve(value)
        .then((v)=>{
            resolvedObj[key] = v
            count++
            if (count === objArr.length){
                resolve(resolvedObj)
            }
        })
        .catch((e)=>{
            reject(e)
        })
    })
})
}