import {styles} from "./dom-2/pimp-my-style.data.js"
let currentPosition = 0
let firtTime = true
let toggler = false

function pimp(){
    const button = document.querySelector("button")
    if (currentPosition === 0) {
        toggler = true
        if (!firtTime) button.classList.toggle("unpimp")
    }
    if (currentPosition === styles.length - 1) {
        toggler = false
        button.classList.toggle("unpimp")
    }

    if (toggler){
        button.classList.add(styles[currentPosition])
        currentPosition++
    }else{
        button.classList.remove(styles[currentPosition])
        currentPosition--
    }
    firtTime = false
}
export {pimp}