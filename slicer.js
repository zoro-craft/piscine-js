function slice(arg,start, end = arg.length){
    let result
    let isArray = Array.isArray(arg)

    if (isArray) {
        result = []
    } else {
        result = ""
    }

    if (start < 0){
        start = arg.length + start
    }

    if (end < 0){
        end = arg.length + end
    }

    for(let i = start; i < end; i++){
        if (isArray){
            result.push(arg[i])
        }else {
            result+=arg[i]
        }
    }

    return result
}
console.log(slice('abcdef', -2))