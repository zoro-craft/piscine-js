function retry(count, callback) {
    return async function (...args) {
        let lastError
        for (let i = 0; i <= count; i++) {
            try {
                let value = await callback(...args)
                return value
            } catch (e) {
                lastError = e
            }
        }
        throw lastError
    }
}

function timeout(delay, callback) {
    return async function (...args) {
        const timeout = new Promise((_, reject) => {
            setTimeout(() => {
                reject(new Error('timeout'))
            }, delay)
        })
        try {
            let value = await Promise.race([callback(...args), timeout])
            return value
        }catch(e){
            throw e
        }
    }
}
