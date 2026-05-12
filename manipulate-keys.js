function filterKeys(nutrients, func){
    const nutrientsArr = Object.entries(nutrients)
    const filteredArr = nutrientsArr.filter(([key, value])=>{
        return func(key)
    })
    const newObj = Object.fromEntries(filteredArr)
    return newObj
}

function mapKeys(nutrients, func){
    const nutrientsArr = Object.entries(nutrients)
    const mappedArr = nutrientsArr.map(([key, value])=>{
        return [func(key), value]
    })
    const newObj = Object.fromEntries(mappedArr)
    return newObj
}

function reduceKeys(nutrients, func, start){
    const nutrientsArr = Object.entries(nutrients)
    let reducedValue
    if(start !== undefined){
       reducedValue = nutrientsArr.map(e => e[0]).reduce(func, start)
    }else{
        reducedValue = nutrientsArr.map(e => e[0]).slice(1).reduce(func, nutrientsArr[0][0])
    }
    return reducedValue
}
const nutrients = { carbohydrates: 12, protein: 20, fat: 5 }

console.log(reduceKeys(nutrients, (acc, cr) => (acc += (cr.length <= 4) & 1)))
