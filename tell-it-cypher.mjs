import {readFile, writeFile} from "node:fs/promises"
import { Buffer } from "node:buffer"

const filePath = process.argv[2]
const keyword = process.argv[3]
const newFileName = process.argv[4]
const extension = filePath.split('.')[1]
if (keyword === "encode"){
    const buf = await readFile(filePath)
    const encoded = buf.toString('base64')
    await writeFile(newFileName || "cypher.txt", encoded)
}
if (keyword === "decode"){
    const base64Data = await readFile(filePath, 'utf-8')
    const decoded = Buffer.from(base64Data, 'base64')
    await writeFile( newFileName || "clear.txt", decoded)
}