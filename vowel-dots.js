const vowels = /[AEIOUaeiou]/g
function vowelDots(str){
    const replacement = "$&."
    const newStr = str.replace(vowels, replacement)
    return newStr
}
