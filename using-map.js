function citiesOnly(arr){
    const newArr = arr.map((item)=>{
        return item.city
    })
    return newArr
}

function upperCasingStates(arr){
    const newArr = arr.map((str)=>{
        let splitted = str.split(" ")
        splitted = splitted.map((element)=>{
            return element[0].toUpperCase() +(element.slice(1) || "")
        })
        return splitted.join(" ")
    })
    return newArr
}

function fahrenheitToCelsius(arr){
    const result = arr.map((item)=>{
        const strValue = item.slice(0,-2)
        const numValue = Number(strValue)
        const toCelcius = (numValue - 32) * 5 / 9
        const roundedNum = Math.floor(toCelcius)
        const finalResult = roundedNum + "°C"
        return finalResult
    })
    return result
}

function trimTemp(arr){
    const result = arr.map((item)=>{
        const copy = {...item}
        
        copy.temperature = copy.temperature.replaceAll(" ", "")
        return copy
    })
    return result
}

function tempForecasts(arr){
    let trimmed = trimTemp(arr)
    let states = upperCasingStates(trimmed.map(o=>o.state))
    let cities = citiesOnly(trimmed)
    let temperatures = fahrenheitToCelsius(trimmed.map(o=>o.temperature))
    let result = cities.map((city, i)=>{
    let str = `${temperatures[i]}elsius in ${city}, ${states[i]}`
    return str
    })
    return result
}


console.log(tempForecasts([
  {
    city: 'Pasadena',
    temperature: ' 101 °F',
    state: 'california',
    region: 'West',
  },
]))