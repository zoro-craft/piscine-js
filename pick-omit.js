function pick(obj, arg) {
    const newObj = {}
    //loop over keys
    Object.keys(obj).forEach((key) => {
        const value = obj[key]
        if (typeof arg === "string") {
            if (arg === key) newObj[key] = value
        } else {
            if (arg.includes(key)) {
                newObj[key] = value
            }
        }
    })
    return newObj
}
function omit(obj, arg) {
    const newObj = {}
    Object.keys(obj).forEach((key) => {
        if (!arg.includes(key)) {
            const value = obj[key]
            newObj[key] = value
        }
    })
    return newObj
}


