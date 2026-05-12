const nutritionDB = {
  tomato:  { calories: 18,  protein: 0.9,   carbs: 3.9,   sugar: 2.6, fiber: 1.2, fat: 0.2   },
  vinegar: { calories: 20,  protein: 0.04,  carbs: 0.6,   sugar: 0.4, fiber: 0,   fat: 0     },
  oil:     { calories: 48,  protein: 0,     carbs: 0,     sugar: 123, fiber: 0,   fat: 151   },
  onion:   { calories: 0,   protein: 1,     carbs: 9,     sugar: 0,   fiber: 0,   fat: 0     },
  garlic:  { calories: 149, protein: 6.4,   carbs: 33,    sugar: 1,   fiber: 2.1, fat: 0.5   },
  paprika: { calories: 282, protein: 14.14, carbs: 53.99, sugar: 1,   fiber: 0,   fat: 12.89 },
  sugar:   { calories: 387, protein: 0,     carbs: 100,   sugar: 100, fiber: 0,   fat: 0     },
  orange:  { calories: 49,  protein: 0.9,   carbs: 13,    sugar: 9,   fiber: 0.2, fat: 0.1   },
}

function filterEntries(groceriesCart, func){
    const groceriesCartArr = Object.entries(groceriesCart)
    const filteredArr = groceriesCartArr.filter(func)
    const newObj = Object.fromEntries(filteredArr)
    return newObj
}

function mapEntries(groceriesCart, func){
    const groceriesCartArr = Object.entries(groceriesCart)
    const mappedArr = groceriesCartArr.map(func)
    const newObj = Object.fromEntries(mappedArr)
    return newObj
}

function reduceEntries(groceriesCart, func, start){
    const groceriesCartArr = Object.entries(groceriesCart)
    let reducedValue
    if (start !== undefined){
        reducedValue = groceriesCartArr.reduce(func, start)
    } else {
        reducedValue = groceriesCartArr.slice(1).reduce(func, groceriesCartArr[0])
    }
    return reducedValue
}



function totalCalories(groceriesCart){
    const groceriesCartArr = Object.entries(groceriesCart)
    let totalCalories = groceriesCartArr.reduce((acc, [k, v])=>{
        const dbCalories = nutritionDB[k].calories
        const per100grams = v / 100
        const value = dbCalories * per100grams
        return +(value + acc).toFixed(1)
    }, 0)
    return totalCalories
}

function lowCarbs(groceriesCart){
    const groceriesCartArr = Object.entries(groceriesCart)
    const filteredArr = groceriesCartArr.filter(([k, v])=>{
        const per100grams = nutritionDB[k].carbs
        const totalCarbs = (v / 100) * per100grams
        return totalCarbs < 50
    })
    const newObj = Object.fromEntries(filteredArr)
    return newObj
}

function cartTotal(groceriesCart) {
    const resultArr = Object.entries(nutritionDB).map(([k, v])=>{
        const currentObjArr = Object.entries(v).map(([k2, v2])=>{
            const groceriesCartGrams = groceriesCart[k]
            const perGrams = groceriesCartGrams / 100
            let total = +(perGrams * v2).toFixed(3)
            return [k2, total]
        })
        return [k, Object.fromEntries(currentObjArr)]
    })
    const filteredResultArr = resultArr.filter(([k])=>{
        const groceriesCartKeys = Object.keys(groceriesCart)
        if ( groceriesCartKeys.includes(k)) return true
    })
    const resultObj = Object.fromEntries(filteredResultArr)
    return resultObj
}





