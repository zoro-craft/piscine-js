function addWeek(date) {
  const weekDays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
    "secondMonday",
    "secondTuesday",
    "secondWednesday",
    "secondThursday",
    "secondFriday",
    "secondSaturday",
    "secondSunday",
  ];

  let firstDay = new Date("0001-01-01")
  let offsetMs = date - firstDay
  let msPerDay = 1000 * 60 * 60 * 24
  let sub = date - firstDay
  let dayCount = Math.floor(sub / msPerDay) 
  let weekDayIndex = dayCount % 14
  console.log(weekDayIndex)
  return weekDays[weekDayIndex]
}

function timeTravel({ date, hour, minute, second }) {
    let date2 = new Date(date)
    date2.setHours(hour)
    date2.setMinutes(minute)
    date2.setSeconds(second)
    return date2
}

console.log(addWeek(new Date("2020-05-29")))

