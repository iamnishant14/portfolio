// Regenerates the résumé PDF from the built site's print layout, so it can only hold what the site shows.
// Run `npm run build` first, and again after content changes. Set PW_CHANNEL=chrome to use installed Chrome.
import { createServer } from 'node:http'
import { copyFileSync, existsSync, readFileSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'
import { chromium } from 'playwright'

const OUT = 'out'
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' }

const server = createServer((req, res) => {
  let file = join(OUT, decodeURIComponent(req.url.split('?')[0]))
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
  if (!existsSync(file)) {
    res.writeHead(404)
    return res.end()
  }
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' })
  res.end(readFileSync(file))
}).listen(0)

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL })
const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })
const page = await context.newPage()
await page.goto(`http://localhost:${server.address().port}/`, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.pdf({ path: 'public/resume.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true })
await browser.close()
server.close()

// Also updates the build, so the site check reads the new file without building twice
copyFileSync('public/resume.pdf', join(OUT, 'resume.pdf'))
