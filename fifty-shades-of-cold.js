import { colors } from "./fifty-shades-of-cold.data.js"

function generateClasses(){
    const style = document.createElement("style")
    style.textContent = colors.map((item)=>{
        return `.${item} { background: ${item}; }`
    }).join('\n')
    document.head.append(style)
}

function generateColdShades(){
    colors.forEach((item)=>{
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