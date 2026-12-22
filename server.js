import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, resolve, sep } from 'node:path'

const root = resolve('dist')
const port = process.env.PORT || 8000
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css' }

createServer(async (req, res) => {
  let file = join(root, req.url.split('?')[0])
  if (!file.startsWith(root + sep) || !extname(file)) file = join(root, 'index.html')
  try {
    const body = await readFile(file)
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' })
    res.end(body)
  } catch {
    res.writeHead(404).end('Not found')
  }
}).listen(port, '0.0.0.0', () => console.log(`Listening on ${port}`))
