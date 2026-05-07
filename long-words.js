function longWords(arr){
    const result = arr.every((item)=>{
        return item.length >= 5
    })
    return result
}

function oneLongWord(arr){
    const result = arr.some((item)=>{
        return item.length >= 10
    })
    return result
}

function noLongWords(arr){
    const result = arr.every((item)=>{
        return item.length < 7
    })
    return result
}