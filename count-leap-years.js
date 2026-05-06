function countLeapYears(date){
    const lastYear = date.getFullYear()
    let count = 0
    for (let i = 1; i < lastYear; i++){
        let currentYearDate = new Date(String(i),1,29)
        let yearMonth = currentYearDate.getMonth()
        if (yearMonth === 1){
            count++
        }
    }
    return count
}