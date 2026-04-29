function indexOf(arr, value, start = 0){
    //handle negative start
    if (start < 0) {
        start = arr.length + start
    }
    //loop over the array
    for (let i = start; i < arr.length; i++){
        if (arr[i]== value){
            return i
        }
    }
    return -1
}

function lastIndexOf(arr, value, start = 0){
    //handle negative start
    if (start < 0) {
        start = arr.length + start
    }
    let index = -1
    //loop over the array
    // arr = arr.slice(start, arr.length)
    for (let i = start; i < arr.length; i++){
        if (arr[i]== value){
            index = i
        }
    }
    return index
}

function includes(arr, value){
    return indexOf(arr, value) === -1 ? false : true
}