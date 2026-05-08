import { colors } from "./fifty-shades-of-cold.data.js"

function generateClasses(){
    const style = document.createElement("style")
    style.textContent = colors.map((item)=>{
        return `.${item} { background: ${item}; }`
    }).join('\n')
    document.head.append(style)
}

function generateColdShades(){
    const arr = ["aqua", "blue", "turquoise", "green", "cyan", "navy", "purple"]
    const filtered = colors.filter((item1)=>{
    const isIncluded = arr.some((item2)=>{
        return item1.includes(item2)
    })
    return isIncluded
    })

    filtered.forEach((item)=>{
        const div = document.createElement('div')
        div.className = item
        div.textContent = item
        document.body.append(div)
    })
}

function choseShade(shade){
    const divs = [...document.querySelectorAll('div')]
    divs.forEach((item)=>{
        item.className = shade
    })
}
export {generateClasses,generateColdShades, choseShade}