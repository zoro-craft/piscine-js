function interpolation({ step, start, end, callback, duration }) {
    const delay = duration / step
    const advance = (end - start) / step
    for (let i = 0; i < step; i++){
        const x = start + advance * i
        const y = (i + 1) * delay
        setTimeout(()=>callback([x, y]), y)
    }
}