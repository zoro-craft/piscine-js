function ceil (num) {
    let trunked = trunc(num)
/*     if (num == trunked){
        return num
    } */
    return trunked > 0 ? trunked + 1 : trunked
};

function floor (num) {
    let trunked = trunc(num)
/*     if (num == trunked){
        return num
    } */
    return trunked > 0 ? trunked : trunked -1
};

function round (num) {
    let trunked = trunc(num)
    if (num == trunked){
        return num
    }
    //check sign
    let isNegative = false
    if (num < 0) {
        num = -num
        isNegative = !isNegative
    }
    let result = 0
    let sub = num - trunc(num)
    if (sub < 0.5){
        result = trunc(num)
    }
    if (sub >= 0.5){
        result = trunc(num) + 1
    }
    return isNegative ? -result : result
}

function trunc(num){
    //check sign
    let isNegative = false
    if (num < 0){
        num = -num
        isNegative = !isNegative
    }
    let step = 1
    let steps = []
    while (step <= num){
        steps.push(step)
        step*=2
    }
    let result = 0
    for( let i = steps.length -1; i >= 0; i--){
        if (result + steps[i] <= num){
            result += steps[i]
        }
    }
    return isNegative ? -result : result
}