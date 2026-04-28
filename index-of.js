function indexOf(arr, value, startIndex = 0){
    let id = -1
    let found = false
    arr.slice(startIndex).forEach((element, index)=>{
        if (element === value && !found) {
            id = index
            found = true
        }
    })
    return found ? id + startIndex : -1
}

function lastIndexOf(arr, value, end = arr.length-1){
    let id = -1
     arr.slice(0, end+1).forEach((element, index)=>{
        if (element === value) {
            id = index
        }
    })
    return id
}

function includes(arr, value){
    let doesExist = false
    arr.forEach((element)=>{
        if (element === value ){
            doesExist = true 
        }
    })
    return doesExist
}