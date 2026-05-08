function getArchitects(){
    const architects = document.querySelectorAll('a')
    const nonArchitects = document.querySelectorAll('span')
    return [[...architects], [...nonArchitects]]
}

function getClassical(){
    const architects = getArchitects()[0]
    const classical = architects.filter((item)=>{
        return item.className.includes("classical")
    })
    const nonClassical = architects.filter((item)=>{
        return !item.className.includes("classical")
    })
    return [classical, nonClassical]
}

function getActive(){
    const classical = getClassical()[0]
    const active = classical.filter((item)=>{
        return item.classList.contains('active')
    })
    const nonActive = classical.filter((item)=>{
        return !item.classList.contains('active')
    })
    return [active, nonActive]
}

function getBonannoPisano(){
    const active = getActive()[0]
    const bonannoPisano = active.find((item)=>{
        return item.id === "BonannoPisano"
    })
    const remaining = active.filter((item)=>{
        return item.id !== "BonannoPisano"
    })
    return [bonannoPisano, remaining]
}
export {getArchitects, getClassical, getActive, getBonannoPisano}