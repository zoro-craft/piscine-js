import {readdir} from "node:fs/promises"

const path = process.argv[2] || "./"
const files = await readdir(path)

const formattedFiles = files.map((fileName)=>{
    const firstPart = fileName.split('.')[0]
    const firstName = firstPart.split('_')[0]
    const lastName = firstPart.split('_')[1]
    return `${lastName} ${firstName}`
})
const sortedFiles = formattedFiles.sort()
sortedFiles.forEach((sentence, index)=>{
    console.log(index + 1 + ".", sentence)
})
