function matchCron(str, date) {
  const strArr = str.split(" ");
  const obj = {
    min: strArr[0],
    hour: strArr[1],
    dayOfMonth: strArr[2],
    month: strArr[3],
    dayOfWeek: strArr[4],
  };
  console.log(obj);
  console.log(date.getDay() || 7);
  if (obj.min !== "*" && Number(obj.min) !== date.getMinutes()) {
    return false;
  }
  if (obj.hour !== "*" && Number(obj.hour) !== date.getHours()) {
    return false;
  }
  if (obj.dayOfMonth !== "*" && Number(obj.dayOfMonth) !== date.getDate()) {
    return false;
  }
  if (obj.month !== "*" && Number(obj.month) !== date.getMonth() + 1) {
    return false;
  }
  if (obj.dayOfWeek !== "*" && (Number(obj.dayOfWeek)) !== (date.getDay() || 7)) {
    return false;
  }
  return true;
}
console.log(matchCron("* * * * 1", new Date("2020-06-01 00:00:00")));
