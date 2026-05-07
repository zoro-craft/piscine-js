function every(arr, func){
    for(let i = 0; i < arr.length; i++){
        const result = func(arr[i], i, arr)
        if (!result) return false
    }
    return true
}

function some(arr, func){
    for(let i = 0; i < arr.length; i++){
        const result = func(arr[i], i, arr)
        if (result) return true
    }
    return false
}

function none(arr, func){
    let bool = false
    for(let i = 0; i < arr.length; i++){
        const result = func(arr[i], i, arr)
        if (result) {
            bool = true
            break
        }
    }
    return !bool ? true : false
}