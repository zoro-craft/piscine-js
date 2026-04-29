function reverse(arg){
    //convert to arr if string
    let isString = false
    if (typeof arg === "string"){
        arg = arg.split("")
        isString = true
    }
    let result = []
    for(let i = arg.length -1; i >=0 ; i--){
        result.push(arg[i])
    }
    return isString ? result.join("") : result
}