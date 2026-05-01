function sameAmount(str, firstRegex, secondRegex) {
    firstRegex = new RegExp(firstRegex, "g")
    secondRegex = new RegExp(secondRegex, "g")
    const first = str.match(firstRegex)?.length || 0
    const second = str.match(secondRegex)?.length || 0
    return first === second
}
