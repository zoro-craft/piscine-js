function isFriday(date){
    return date.getDay() === 5
}

function isWeekend(date){
    return date.getDay() === 6 || date.getDay() === 0
}

function isLeapYear(date){
    const year = date.getFullYear()
    if (year % 4 === 0){
        if ( year % 100 != 0 || (year % 100 === 0 && year % 400 === 0)){
            return true
        }
    }
    return false
}

function isLastDayOfMonth(date){
    const currentMonth = date.getMonth()
    const copy = new Date(date)
    const nextDayDate = copy.setUTCDate(copy.getUTCDate() + 1)
    const nextDayMonth = copy.getMonth()
    return currentMonth !== nextDayMonth ? true : false
}