function generateLetters(){
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const letters = []
    for (let i = 1 ; i <= 120; i++){
        const div = document.createElement("div")
        div.textContent = alphabet[Math.floor(Math.random() * 26)]
        div.style.fontSize = i + 10 + "px"
        switch (true){
            case i >= 1 && i <= 40 :
                div.style.fontWeight = 300 
                break
            case i >= 41 && i <= 80 :
                div.style.fontWeight = 400
                break
            case i >= 81 && i <= 120 :
                div.style.fontWeight = 600
                break
        }
        document.body.append(div)
    }
}   
export {generateLetters}