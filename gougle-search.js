function queryServers(serverName, q){
    //construct 2 urls
    let url1 = `/${serverName}?q=${q}`
    let url2 = `/${serverName}_backup?q=${q}`
    //race them
    let value = Promise.race([getJSON(url1), getJSON(url2)])
    return value
}

async function gougleSearch(q){
    let timeoutPromise = new Promise((resolve, reject)=>{
        setTimeout(()=>{
            reject(new Error('timeout'))
        }, 80)
    })
    try {
        let resultArr = await Promise.race([ Promise.all([queryServers("web", q), queryServers("image", q), queryServers("video", q)]), timeoutPromise])
        let obj = {
            web : "",
            image : "",
            video : ""
        }
        let  i = 0
        for (let key in obj){
            obj[key] = resultArr[i]
            i++
        }
        return obj
    }catch(e){
        return e
    }
}