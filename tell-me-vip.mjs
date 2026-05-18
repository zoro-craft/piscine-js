import {readdir, readFile, writeFile} from "node:fs/promises"
const path = process.argv[2] || "./"
const fileNames = await readdir(path)
const filesData = await Promise.all(fileNames.map(async (fileName)=>{
    const str = await readFile(`${path}/${fileName}`, 'utf-8')
    const obj = JSON.parse(str)
    obj.filename = fileName
    return obj
})) 
const filteredData = filesData.filter((obj)=>{
    return obj.answer === "yes"
})

const filteredFileNames = filteredData.map((obj)=>{
    return obj.filename
})
const formattedFileNames = filteredFileNames.map((fileName)=>{
    const firstPart = fileName.split('.')[0]
    const firstName = firstPart.split('_')[0]
    const lastName = firstPart.split('_')[1]
    return `${lastName} ${firstName}`
})
const sortedFileNames = formattedFileNames.sort()
const numberedFileNames = sortedFileNames.map((fileName, index)=>{
    return `${index + 1}. ${fileName}`
})
const finalResult = numberedFileNames.join('\n')
await writeFile("vip.txt", finalResult)