function fold(arr, func, acc){
    for (let i = 0; i < arr.length; i++){
        acc = func(acc, arr[i])
    }
    return acc
}
function foldRight(arr, func, acc){
    for (let i = arr.length - 1; i >= 0; i--){
        acc = func(acc, arr[i])
    }
    return acc
}

function reduce(arr, func, acc){
    if( arr.length < 1) throw new Error()
    if ( acc === undefined) acc = arr[0]

    for (let i = 1; i < arr.length; i++){
        acc = func(acc, arr[i])
    }
    return acc
}

function reduceRight(arr, func, acc){
    if( arr.length < 1) throw new Error()
    if ( acc === undefined) acc = arr[arr.length - 1]

    for (let i = arr.length - 2; i >= 0; i--){
        acc = func(acc, arr[i])
    }
    return acc
}
