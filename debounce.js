function debounce(func, delay) {
    let timerId = null
    return function (...args) {
        clearTimeout(timerId)
        timerId = setTimeout(() => func(...args), delay)
    }
}

function opDebounce(func, delay, options = { leading: false }) {
    let timerId = null
    return function (...args) {
        if (options.leading) {
            if (timerId === null) {
                func(...args)
            }
            clearTimeout(timerId)
            timerId = setTimeout(() => {
                timerId = null
            }, delay)
        } else {
            clearTimeout(timerId)
            timerId = setTimeout(()=>func(...args), delay)
        }
    }
}