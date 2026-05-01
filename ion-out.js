function ionOut(str){
    const regex = /\w*t(?=ion)/g
    const words = str.match(regex) || []
    return words
}