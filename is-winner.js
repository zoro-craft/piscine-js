async function isWinner(countryName) {
    //country won the world cup
    let countryObj
    try {
        countryObj = await db.getWinner(countryName)
    } catch (e) {
        return `${countryName} never was a winner`
    }
    //check if the country is european
    const { id: countryId, continent } = countryObj
    if (continent !== "Europe") {
        return `${countryName} is not what we are looking for because of the continent`
    }
    //check the number of wins of that country 
    let resultObjArr
    try {
        resultObjArr = await db.getResults(countryId)
        if (resultObjArr.length < 3) {
            return `${countryName} is not what we are looking for because of the number of times it was champion`
        }
    } catch (e) {

    }
    //final result
    const yearsArr = []
    const scoresArr = []
    resultObjArr.forEach(({score, year}) => {
        yearsArr.push(year)
        scoresArr.push(score)
    });
    const years = yearsArr.join(", ")
    const results = scoresArr.join(", ")
    const finalResult = `${countryName} won the FIFA World Cup in ${years} winning by ${results}`
    return finalResult
}