function fusion(a, b) {
    function isOBj(arg) {
        return arg && !Array.isArray(arg) && typeof arg === "object"
    }
    const result = {...a}
    for (let key in b){
        let x = a[key]
        let y = b[key]
        if (Array.isArray(x) && Array.isArray(y)){
            result[key] = [...x, ...y]
        }else if (typeof x === "string" && typeof y === "string"){
            result[key] = x + ' ' + y
        }else if (typeof x === "number" && typeof y === "number"){
            result[key] = x + y
        }else if(isOBj(x) && isOBj(y)){
            result[key] = fusion(x, y)
        }else {
            result[key] = y
        }
    }
    return result
}
