function throttle(func, delay){
    let lastCall = 0
    return function(...args){
        let now = Date.now()
        if (now - lastCall >= delay){
            func(...args)
            lastCall = now
        }
    }
}

function opThrottle(func, delay, options = {}) {
    let timerId = null
    let lastArgs = null
    return function(...args){
        lastArgs = args
        if (timerId){
            return
        }
        if (options.leading){
            func(...lastArgs)
            lastArgs = null
        }
        timerId = setTimeout(function fire(){
            if(options.trailing && lastArgs){
                func(...lastArgs)
                lastArgs = null
                timerId = setTimeout(fire, delay)
            }else{
                timerId = null
            }
        }, delay)
    }
}