function map(arr, func){
    const newArr = []
    for ( let i = 0; i < arr.length; i++ ){
        newArr.push(func(arr[i], i, arr))
    }
    return newArr
}

function flatMap(arr, func){
    const newArr = []
    for ( let i = 0; i < arr.length; i++ ){
        let newItem = func(arr[i], i, arr)
        if (typeof newItem === "object"){
            newArr.push(...newItem)
            continue
        }
        newArr.push(newItem)
    }
    return newArr
}