function slice(arg, start, end = arg.length){
    let isString = typeof arg === "string"
    if (isString){
        arg = arg.split("")
    }

    if (end < 0) {
        end = arg.length + end
    }

    if (start < 0){
        start = arg.length + start
    }

    let result = []
    for ( let i = start; i < end; i++){
        result.push(arg[i])
    }
    return isString ? result.join("") : result
}