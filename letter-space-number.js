function letterSpaceNumber(str) {
    const regex = /[A-Za-z] \d(?![\dA-Za-z])/g
    const result = str.match(regex)
    return result ? result : []
}