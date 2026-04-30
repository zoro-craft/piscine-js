function triangle(str, num){
    let result = ""
    for (let i = 1; i <= num; i++){
        if (i > 1){
            result += '\n'
        }
        result += str.repeat(i)
    }
    return result
}