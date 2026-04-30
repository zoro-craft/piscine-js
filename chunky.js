function chunk(arr, size){
    let result = []

    for (let i = 0; i < arr.length; i++){
        const temp = arr.slice(i, i + size)
        i = i + size - 1
        result.push(temp)
    }
    return result
}

console.log(chunk(["hello", "there", "my" , "name", "is"], 2))
