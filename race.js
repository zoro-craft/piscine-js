function race(arr) {
    return new Promise((resolve, reject) => {
        arr.forEach(promise => {
            promise
                .then((v) => resolve(v))
                .catch((e) => reject(e))
        })
    });
}

function some(arr, count) {
    if (arr.length === 0 || count < 1) {
        return Promise.resolve([])
    }
    return new Promise((resolve, reject) => {
        let resultArr = []
        let resolvedCount = 0
        arr.forEach((promise => {
            Promise.resolve(promise)
                .then((value) => {
                    resultArr.push(value)
                    resolvedCount++
                    if (resolvedCount === count) {
                        resolve(resultArr.reverse())
                    }
                })
        }))
    })
}