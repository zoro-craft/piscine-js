function firstDayWeek(week, yearStr){
    //create a date with that year
    let date = new Date(yearStr)
    //get current day of week
    let msToAdd = 1000 * 60 * 60 * 24 * 7 * (week - 1)
    let currentWeekMs = date.getTime() + msToAdd
    let currentWeekDate = new Date(currentWeekMs)
    //get  first day of week date
    while(currentWeekDate.getUTCDay() !== 1){
        let current = currentWeekDate.getUTCDate()
        //if bigger
        if (currentWeekDate.getUTCDay() > 1){
            currentWeekDate.setUTCDate(current - 1)
        }else{ // if smaller
            currentWeekDate.setUTCDate(current - 6)
        }
    }
    // handle if the first day of the week is in the previous year
    if (currentWeekDate < date){
        currentWeekDate = new Date(date)
    }
    //get final format
    let finalFormat = currentWeekDate.toISOString().split("T")[0]
    let finalOutput = finalFormat.split('-').reverse().join('-')
    return finalOutput
}