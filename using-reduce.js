function adder(arr, start = 0) {
    const result = arr.reduce((acc, currentNum) => {
        return acc + currentNum
    }, start)
    return result
}

function sumOrMul(arr, start = 0) {
    const result = arr.reduce((acc, currentNum) => {
        return currentNum % 2 === 0 ? acc * currentNum : acc + currentNum
    }, start)
    return result
}

function funcExec(arr, start = 0) {
    const result = arr.reduce((acc, func) => {
        return func(acc)
    }, start)
    return result
}

const numbers = [0, 2, 3]
console.log(adder([1, 2, 3, 4], 10))