function DNA(str){
    let result = ""
    for (let i = 0; i < str.length; i++){
        let char = str[i]
        switch(char){
            case "C":
                char = "G"
                break;
            case "G":
                char = "C"
                break;
            case "A":
                char = "T"
                break;
            case "U":
                char = "A"
                break;
        }
        result += char
    }
    return result
}

function RNA(str){
    let result = ""
    for (let i = 0; i < str.length; i++){
        let char = str[i]
        switch(char){
            case "G":
                char = "C"
                break;
            case "C":
                char = "G"
                break;
            case "T":
                char = "A"
                break;
            case "A":
                char = "U"
                break;
        }
        result += char
    }
    return result
}