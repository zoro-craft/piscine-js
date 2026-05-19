import http from "node:http"
import { writeFile, mkdir } from "node:fs/promises"
const allowedFriends = ["Caleb_Squires", "Tyrique_Dalton", "Rahima_Young"]
const port = 5000
const server = http.createServer(async (req, res) => {
    res.setHeader("Content-Type", "application/json")
    //gather credentials
    const authHeader = req.headers.authorization
    if (!authHeader) {
        res.writeHead(401)
        res.end(JSON.stringify({ error: "Authorization Required" }))
        return
    }
    if (authHeader.split(' ').length !== 2 || authHeader.split(' ')[0] !== "Basic") {
        res.writeHead(401)
        res.end(JSON.stringify({ error: "Authorization Required" }))
        return
    }
    const secondPart = authHeader.split(' ')[1]
    const decoded = Buffer.from(secondPart, 'base64').toString('utf-8')
    const username = decoded.split(':')[0]
    const password = decoded.split(':')[1]
    //check credentials
    if (!allowedFriends.includes(username) || !(password === "abracadabra")) {
        res.writeHead(401)
        res.end(JSON.stringify({ error: "Authorization Required" }))
        return
    }
    const filename = "./guests" + req.url + ".json"
    let data = ""
    req.on("data", (chunk) => data += chunk)

    req.on("end", async () => {
        try {
            if (req.method !== 'POST') {
                res.writeHead(400)
                res.end(JSON.stringify({ error: "bad request" }))
                return
            }
            await mkdir("./guests", { recursive: true })
            await writeFile(filename, req.headers.body || data)
            res.writeHead(200)
            res.end((req.headers.body || data))
        } catch (e) {
            res.writeHead(500)
            res.end(JSON.stringify({ error: "server failed" }))
        }
    })
})

server.listen(port, () => {
    console.log("listening on port", port)
})