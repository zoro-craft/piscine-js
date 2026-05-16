async function series(arr){
    let newArr = []
    for (let i = 0; i < arr.length; i++){
        let value = await arr[i]()
        newArr[i] = value
    }
    return newArr
}