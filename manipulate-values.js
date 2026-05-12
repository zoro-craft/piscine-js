function filterValues(nutrients, func){
    const nutrientsArr = Object.entries(nutrients)
    const filteredArr = nutrientsArr.filter(([key, value])=>{
        return func(value)
    })
    const newObj = Object.fromEntries(filteredArr)
    return newObj
}

function mapValues(nutrients, func){
    const nutrientsArr = Object.entries(nutrients)
    const mappedArr = nutrientsArr.map(([key, value])=>{
        return [key, func(value)]
    })
    const newObj = Object.fromEntries(mappedArr)
    return newObj 
}

function reduceValues(nutrients, func, start = 0){
    const nutrientsArr = Object.entries(nutrients)
    const reducedValue = nutrientsArr.reduce((acc ,[key,value])=>{
        return func(acc ,value)
    }, start)
    return reducedValue 
}

const nutrients = { carbohydrates: 12, protein: 20, fat: 5 }
console.log(reduceValues(nutrients, (acc, cr) => acc + cr))
console.log(reduceValues({ a: 1, b: 2, c: 3 }, (acc, cr) => acc + cr, 3))
