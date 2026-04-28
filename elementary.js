function multiply(a, b){
    let result = 0
    let isNegative = false
    if( a < 0){
        a = -a
        isNegative = !isNegative
    }
    if( b < 0){
        b = -b
        isNegative = !isNegative
    }
    for (let i = 0; i < b; i++){
        result+= a
    }
    if (isNegative) return -result
    return result
}

function divide(a, b){
    let isNegative = false
    if (a < 0){
        a = -a
        isNegative = !isNegative
    }
    if (b < 0){
        b = -b
        isNegative = !isNegative
    }
    let count = 0
    
    while(a >= b){
        a-=b
        count++
    }
    return isNegative ? -count : count
}

function modulo(a, b){
    return a - multiply(divide(a,b),b)
}