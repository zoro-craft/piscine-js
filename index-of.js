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

function lastIndexOf(arr, value, start = arr.length -1){
    //handle negative start
    if (start < 0) {
        start = arr.length + start
    }
    //loop over the array
    for (let i = start; i >= 0; i--){
        if (arr[i]== value){
            return i
        }
    }
    return -1
}

function includes(arr, value){
    return indexOf(arr, value) === -1 ? false : true
}