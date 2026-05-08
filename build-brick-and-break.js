function build(amount){
    let count = 0
    function createBrick(){
        //check if amount is exceeded
        if (amount === 0) return clearInterval(intervalId)
        amount--
        count++
        const div = document.createElement("div")
        div.id = `brick-${count}`
        if (count % 3 == 2){
            div.dataset.foundation="true"
        }
        document.body.append(div)
    }
    const intervalId = setInterval(createBrick, 100)
}

function repair(...ids){
    ids.forEach((id)=>{
        const element = document.getElementById(id)
        if(!element) return
        const isMiddle = element.dataset.foundation
        if(isMiddle){
            element.dataset.repaired = "in progress"
        }else {
            element.dataset.repaired = "true"
        }
    })
}

function destroy(){
    //get all the bricks
    const bricks = document.querySelectorAll("[id^=brick-]")
    const lastBrick = bricks[bricks.length - 1]
    lastBrick.remove()
}

export {build, repair, destroy}
