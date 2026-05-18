import { readdir } from 'node:fs/promises';
const path = process.argv[2] || "./"
const files = await readdir(path)
let count = 0
files.forEach((file)=>{
    count++
})
console.log(count)