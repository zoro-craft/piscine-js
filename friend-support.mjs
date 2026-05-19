import http from "node:http"
import { readFile } from "node:fs/promises"

const port = 5000
const server = http.createServer(async (req, res) => {
    try {
        res.setHeader("Content-Type", "application/json")
        let filename = "./guests" + req.url + ".json"
        let fileContent = await readFile(filename)
        res.writeHead(200)
        res.end(fileContent)
    } catch (e) {
        if (e.code === "ENOENT") {
            res.writeHead(404)
            res.end(JSON.stringify({ error: "guest not found" }))
        } else {
            res.writeHead(500)
            res.end(JSON.stringify({ error: "server failed" }))
        }
    }
})

server.listen(port, ()=>{
    console.log("listening on port", port)
})