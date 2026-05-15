async function getJSON(path, params){
    const queryParams = new URLSearchParams(params)
    const fullUrl = path + '?' + queryParams.toString()
    try {
        const res = await fetch(fullUrl)
        if (!res.ok){
            throw new Error(res.statusText)
        }
        const {data, error} = await res.json()
        if (data) {
            return data
        }
        if (error) {
            throw new Error(error)
        }
    }catch (e) {
        throw e
    }
}