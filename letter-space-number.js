function letterSpaceNumber(str) {
    const regex = /[A-Za-z] \d(?![A-Za-z\d])/g
    return str.match(regex) || []
}