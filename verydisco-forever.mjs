import { writeFile } from "node:fs/promises"

const arg = process.argv[2]
const splittedArg = arg.split(' ')
const halvedArg = splittedArg.map((word) => {
    const halfLength = Math.ceil(word.length / 2)
    const newWord = word.slice(halfLength) + word.slice(0, halfLength)
    return newWord
})
const newArg = halvedArg.join(' ')
await writeFile("verydisco-forever.txt", newArg)