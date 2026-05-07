function filterShortStateName(arr) {
    const result = arr.filter((item) => {
        return item.length < 7
    })
    return result
}

function filterStartVowel(arr) {
    const vowels = ["a", "e", "i", "o", "u"]
    const result = arr.filter((item) => {
        return vowels.includes(item[0].toLowerCase())
    })
    return result
}


function filter5Vowels(arr) {
    const vowels = ["a", "e", "i", "o", "u"]
    const result = arr.filter((item) => {
        let count = 0
        for (let i = 0; i < item.length; i++) {
            let currentChar = item[i]
            if (vowels.includes(currentChar)) {
                count++
            }
        }
        return count >= 5
    })
    return result
}


function filter1DistinctVowel(arr) {
    const result = arr.filter((item) => {
        const vowels = {
            "a": false,
            "e": false,
            "o": false,
            "u": false,
            "i": false
        }
        for (let i = 0; i < item.length; i++) {
            let currentChar = item[i].toLowerCase()
            if (typeof vowels[currentChar] === "boolean") {
                vowels[currentChar] = true

            }
        }
        let count = 0
        for (const key in vowels) {
            if (vowels[key] === true) {
                count++
            }
        }
        return count === 1
    })
    return result
}

function multiFilter(arr) {
    const vowels = ["a", "e", "i", "o", "u"]
    const result = arr.filter((obj) => {
        //capital
        if (obj.capital.length < 8) return false
        //name
        if (vowels.includes(obj.name[0].toLowerCase())) return false
        //tag
        let vowelsCount = 0
        for (let i = 0; i < obj.tag.length; i++) {
            let currentChar = obj.tag[i].toLowerCase()
            if (vowels.includes(currentChar)) vowelsCount++
        }
        if (vowelsCount === 0) return false
        //region
        if (obj.region === "South") return false
        return true

    })
    return result
}
