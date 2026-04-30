function pyramid(str, num){
    let result = []
    let spaces = " ".repeat(str.length)
    for (let i = 1; i <= num ; i++){
        result.push(spaces.repeat(num - i) + str.repeat(i * 2 - 1))
    }
    return result.join("\nn")
}
