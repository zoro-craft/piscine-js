import {styles} from "./pimp-my-style.data.js"
let i = 0
let growing = true

export function pimp(){
    //get element
    const button = document.querySelector("button")
    if (growing){
        button.classList.add(styles[i])
        i++
        if ( i === styles.length){
            growing = false
            button.classList.toggle("unpimp")
        }
    }else{
        i--
        button.classList.remove(styles[i])
        if (i === 0){
            growing = true
            button.classList.toggle("unpimp")
        }
    }
}