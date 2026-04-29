function multiply(a, b) {
    let isNegative = false
    if (a < 0) {
        a = -a
        isNegative = !isNegative
    }

    if(b < 0){
        b = -b
        isNegative = !isNegative
    }

    let result = 0

    for(let i = 0; i < b; i++) {
        result+= a
    }

    return isNegative ? -result : result
}


function divide(a, b) {
    let isNegative = false
    if (a < 0) {
        a = -a
        isNegative = !isNegative
    }

    if(b < 0){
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

function modulo(a, b) {
    return a - multiply(divide(a,b), b)
}

console.log(modulo(-10,3))
