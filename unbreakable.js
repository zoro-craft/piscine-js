function split(str, dividor){
    let result = []
    let temp = ""
    for (let i = 0; i < str.length; i++){
        if (dividor === "") {
            result.push(str[i])
            continue
        }
        if (str.slice(i, i + dividor.length) === dividor) {
            console.log("hi",str.slice(i, i + dividor.length))
            result.push(temp)
            temp = ""
            i = i + dividor.length - 1
        } else {
            temp += str[i]
        }
    }
    if (dividor !== '') {
        result.push(temp)
    }
    return result
}

function join(arr, dividor){
    let result = ""
    for(let i = 0; i < arr.length; i++){
        if (i > 0){
            result+= dividor
        }
        result += arr[i]
    }
    return result
}

