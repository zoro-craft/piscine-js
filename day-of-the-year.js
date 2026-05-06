function dayOfTheYear(date){
    const currentYear = date.getUTCFullYear()
    const firstDayDate = new Date("1000")
    firstDayDate.setUTCFullYear(currentYear)
    const msInADay = 1000 * 60 * 60 * 24
    const sub = ((date - firstDayDate) / msInADay) +1
    return sub
}
