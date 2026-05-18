import { readFile } from "node:fs/promises"

const fileName = process.argv[2]
const text = await readFile(fileName, "utf-8")
const splittedArg = text.split(' ')
const halvedArg = splittedArg.map((word) => {
    const halfLength = Math.ceil(word.length / 2)
    const newWord =  word.slice(halfLength - 1) + word.slice(0, halfLength -1)
    return newWord
})
const newArg = halvedArg.join(' ')
console.log(newArg)