function cutFirst(str){
    return str.slice(2)
}

function cutLast(str){
    return str.slice(0, -2)
}

function cutFirstLast(str){
    return str.slice(2, -2)
}

function keepFirst(str){
    return str.slice(0, 2)
}

function keepLast(str){
    return str.slice(-2)
}

function keepFirstLast(str){
    let sum = keepFirst(str) + keepLast(str)
    if (str.length < 4) return str
    return sum
}
