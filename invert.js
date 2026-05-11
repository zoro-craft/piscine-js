let obj = { firstName: 'John', lastName: 'Doe', age: 32 }
function invert(obj){
    const newObj = {}
    Object.keys(obj).forEach((key)=>{
        const newKey = obj[key]
        newObj[newKey] = key
    })
    return newObj
}
