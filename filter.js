function filter(arr, func){
    const newArr = []
    for ( let i = 0; i < arr.length; i++){
        const result = func(arr[i], i, arr)
        if (result) newArr.push(arr[i])
    }
    return newArr
}

function reject(arr, func){
    const newArr = []
    for ( let i = 0; i < arr.length; i++){
        const result = func(arr[i], i, arr)
        if (!result) newArr.push(arr[i])
    }
    return newArr
}

function partition(arr, func){
    const pass = []
    const fail = []
    for ( let i = 0; i < arr.length; i++){
        const result = func(arr[i], i, arr)
        result ? pass.push(arr[i]) : fail.push(arr[i])
    }
    return [pass, fail]
}