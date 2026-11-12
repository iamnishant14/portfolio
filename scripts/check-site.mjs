// Measures the built site in out/ and fails if it misses a budget.
// Run `npm run build` first. Set PW_CHANNEL=chrome to use installed Chrome.
import { once } from 'node:events'
import { createServer } from 'node:http'
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { extname, join, resolve, sep } from 'node:path'
import { brotliCompressSync } from 'node:zlib'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { chromium } from 'playwright'

const BUDGET = {
  maxPhoneHeight: 11500,
  maxPrintPages: 3,
  maxJsBrotliKb: 175,
  maxNetworkBrotliKb: 15,
  firstScreen: true,
  // The result panels run past the first screen, to leave room for the longer summary
  maxSecondResultPhone: 1750,
  maxLastResultDesktop: 1750,
}

const OUT = 'out'
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml' }

const ROOT = resolve(OUT)

const server = createServer((req, res) => {
  let path
  try {
    path = decodeURIComponent(req.url.split('?')[0])
  } catch {
    res.writeHead(400)
    return res.end()
  }
  let file = resolve(ROOT, `.${path}`)
  // Serve only files inside out/, so a request like /../.ssh/id_rsa can't read the rest of the disk
  if (file !== ROOT && !file.startsWith(ROOT + sep)) {
    res.writeHead(403)
    return res.end()
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
  if (!existsSync(file)) {
    res.writeHead(404, { 'Content-Type': TYPES['.html'] })
    return res.end(readFileSync(join(OUT, '404.html')))
  }
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' })
  res.end(readFileSync(file))
  // Listen on this machine only, not on the local network
}).listen(0, '127.0.0.1')
await once(server, 'listening')
const base = `http://127.0.0.1:${server.address().port}/`

const failures = []
const expect = (ok, message) => {
  console.log(`${ok ? 'pass' : 'FAIL'}  ${message}`)
  if (!ok) failures.push(message)
}

const html = readFileSync(join(OUT, 'index.html'), 'utf8')
const scripts = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)]
  .filter((match) => !match[0].includes('noModule'))
  .map((match) => match[1].split('?')[0])
const jsBytes = [...new Set(scripts)].reduce((sum, src) => sum + brotliCompressSync(readFileSync(join(OUT, src))).length, 0)
const jsKb = Math.round(jsBytes / 1024)

expect(jsKb <= BUDGET.maxJsBrotliKb, `first-load JS is ${jsKb} KB Brotli (budget ${BUDGET.maxJsBrotliKb})`)
expect(!/\d{10}/.test(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]*>/g, ' ')), 'no 10-digit number in the page text')

const readPdf = async (file) => {
  const task = getDocument({ data: new Uint8Array(readFileSync(file)), verbosity: 0 })
  const pdf = await task.promise
  const { info } = await pdf.getMetadata()
  const parts = [info?.Title, info?.Subject, info?.Keywords, info?.Author].filter(Boolean)
  for (let number = 1; number <= pdf.numPages; number++) {
    const page = await pdf.getPage(number)
    const { items } = await page.getTextContent()
    parts.push(items.map((item) => item.str).join(' '))
    // Links are read too, because a tel: link can hold a number the page doesn't show
    const annotations = await page.getAnnotations()
    parts.push(annotations.map((annotation) => annotation.url ?? '').join(' '))
  }
  const pages = pdf.numPages
  await task.destroy()
  return { pages, text: parts.join('\n') }
}
const publishedPdfs = readdirSync(OUT, { recursive: true }).map(String).filter((file) => file.toLowerCase().endsWith('.pdf'))
expect(publishedPdfs.length === 1 && publishedPdfs[0] === 'resume.pdf', `the only published PDF is resume.pdf (${publishedPdfs.join(', ')})`)
for (const file of publishedPdfs) {
  const { pages, text } = await readPdf(join(OUT, file))
  expect(text.length > 1000, `${file} has readable text (${text.length} characters)`)
  expect(!/(?:\d[\s().+-]*){10}/.test(text), `${file} has no phone number`)
  expect(pages <= BUDGET.maxPrintPages, `${file} is ${pages} pages (budget ${BUDGET.maxPrintPages})`)
  const names = ['Technical Team Lead', 'Associate', 'Software Engineer II', 'JPMorgan Chase & Co.']
  const flat = text.replace(/\s+/g, ' ')
  const absent = names.filter((name) => !flat.includes(name))
  expect(names.length > 0 && absent.length === 0, `${file} matches the site's roles (${names.length} checked) ${absent.join(' | ')}`)
}

const chunkDir = join(OUT, '_next/static/chunks')
const networkChunks = readdirSync(chunkDir, { recursive: true })
  .filter((file) => String(file).endsWith('.js'))
  .map((file) => readFileSync(join(chunkDir, String(file))))
  .filter((source) => source.includes('network-canvas'))
const networkKb = networkChunks.reduce((sum, source) => sum + brotliCompressSync(source).length, 0) / 1024
expect(networkChunks.length > 0 && networkKb <= BUDGET.maxNetworkBrotliKb, `network code is ${networkKb.toFixed(1)} KB Brotli, loaded later (budget ${BUDGET.maxNetworkBrotliKb})`)

const figures = [...readFileSync('app/data/experience.ts', 'utf8').matchAll(/^\s*change: '([^']+)'/gm)].map((match) => match[1])
expect(figures.length > 0 && figures.every((figure) => html.includes(figure)), `static HTML holds every result figure (${figures.length} checked)`)

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL })
const open = async (width, height) => {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  await page.goto(base, { waitUntil: 'networkidle' })
  return { page, errors }
}
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

// Phone
const phone = await open(375, 812)
const phoneHeight = await phone.page.evaluate(() => document.documentElement.scrollHeight)
expect(phoneHeight <= BUDGET.maxPhoneHeight, `page is ${phoneHeight} px tall at 375 px (budget ${BUDGET.maxPhoneHeight})`)
expect((await overflow(phone.page)) === 0, 'no sideways scrolling at 375 px')
expect(phone.errors.length === 0, `no console errors ${phone.errors.join(' | ')}`)
expect(await phone.page.locator('canvas').count() === 0, 'no canvas with reduced motion')
expect(await phone.page.locator('svg.network-fallback').count() === 1, 'the still network shows with reduced motion')

if (BUDGET.firstScreen) {
  const bottom = async (locator) => (await locator.boundingBox()).y + (await locator.boundingBox()).height
  const main = phone.page.locator('main')
  const checks = {
    'employer': main.getByText('JPMorgan Chase & Co.').first(),
    'résumé action': main.getByRole('link', { name: /résumé/i }).first(),
    'email action': main.getByRole('link', { name: /^email/i }).first(),
  }
  for (const [name, locator] of Object.entries(checks)) {
    const y = await bottom(locator)
    expect(y <= 812, `${name} ends at y=${Math.round(y)} on a 375x812 screen`)
  }
  const secondResult = await bottom(phone.page.locator('#results li').nth(1))
  expect(secondResult <= BUDGET.maxSecondResultPhone, `second result ends at y=${Math.round(secondResult)} at 375 px (budget ${BUDGET.maxSecondResultPhone})`)
  const header = phone.page.locator('header')
  expect(await header.getByRole('link', { name: /résumé/i }).isVisible(), 'résumé is in the phone header')
  expect(await header.getByRole('link', { name: 'Contact' }).isVisible(), 'contact is in the phone header')

  const menuButton = phone.page.getByRole('button', { name: 'Open menu' })
  const before = await phone.page.evaluate(() => document.documentElement.scrollHeight)
  await expectHidden(phone.page)
  await menuButton.click()
  const after = await phone.page.evaluate(() => document.documentElement.scrollHeight)
  expect(after === before, 'opening the menu does not change the page height')
  expect(await phone.page.locator('#mobile-menu').isVisible(), 'menu opens')
  await phone.page.keyboard.press('Escape')
  await phone.page.waitForTimeout(50)
  expect(await phone.page.getByRole('button', { name: 'Open menu' }).evaluate((el) => el === document.activeElement), 'Escape returns focus to the menu button')

  const narrow = await open(320, 640)
  const overflowing = (page) => page.evaluate(() => [...document.querySelectorAll('body *')]
    .filter((el) => !el.closest('svg') && el.checkVisibility() && el.getBoundingClientRect().right > document.documentElement.clientWidth + 0.5)
    .map((el) => (el.textContent || '').trim().slice(0, 24) || el.tagName)
    .slice(0, 5)
    .join(' | '))
  expect((await overflow(narrow.page)) === 0, `no sideways scrolling at 320 px ${await overflowing(narrow.page)}`)
  // Text measures slightly wider on some systems, so the page needs room to spare
  await narrow.page.addStyleTag({ content: '*{letter-spacing:0.4px !important}' })
  await narrow.page.waitForTimeout(50)
  expect((await overflow(narrow.page)) === 0, `no sideways scrolling at 320 px with slightly wider text ${await overflowing(narrow.page)}`)

  const desktop = await open(1440, 900)
  const lastRow = await bottom(desktop.page.locator('#results li').last())
  expect(lastRow <= BUDGET.maxLastResultDesktop, `last result ends at y=${Math.round(lastRow)} at 1440 px (budget ${BUDGET.maxLastResultDesktop})`)

  for (const [name, { page }] of [['375', phone], ['1440', desktop]]) {
    const ids = await page.evaluate(() => [...document.querySelectorAll('main section[id]')].map((section) => section.id))
    const lit = []
    for (const id of ids) {
      await page.evaluate((target) => {
        const top = document.getElementById(target).getBoundingClientRect().top + window.scrollY
        window.scrollTo(0, top - window.innerHeight * 0.3)
      }, id)
      await page.waitForTimeout(150)
      lit.push(await page.evaluate(() => [...document.querySelectorAll('[data-ticks] span')]
        .flatMap((tick, index) => (tick.classList.contains('scale-x-100') ? [index] : []))))
    }
    const inOrder = ids.length === 5 && lit.every((ticks, index) => ticks.length === 1 && ticks[0] === index)
    expect(inOrder, `one tick lights per section, in page order, at ${name} px`)
    await page.evaluate(() => window.scrollTo(0, 0))
  }

  expect(!html.includes('opacity:0') && !/class="[^"]*\bopacity-0\b/.test(html), 'no content starts hidden in the static HTML')

  // Opacity multiplies down the tree, so a hidden parent hides the text too
  const opacities = await phone.page.evaluate(() => [...document.querySelectorAll('#results li, #experience li')].map((el) => {
    let opacity = 1
    for (let node = el; node; node = node.parentElement) opacity *= Number(getComputedStyle(node).opacity)
    return opacity
  }))
  expect(opacities.length > 0 && opacities.every((opacity) => opacity === 1), `results and roles are fully visible with reduced motion (${opacities.length} checked)`)

  for (const [name, { page }] of [['375', phone], ['1440', desktop]]) {
    const stops = await page.evaluate(() => [...document.querySelectorAll('a[href], button')]
      .filter((el) => !el.matches('a[href="#main"]') && el.checkVisibility({ visibilityProperty: true })).length)
    const covered = []
    for (const key of ['Tab', 'Shift+Tab']) {
      for (let i = 0; i < stops; i++) {
        await page.keyboard.press(key)
        await page.waitForTimeout(20)
        const text = await page.evaluate(() => {
          const el = document.activeElement
          const header = document.querySelector('header')
          if (!el || el === document.body || el.matches('a[href="#main"]') || header.contains(el)) return null
          return el.getBoundingClientRect().bottom <= header.getBoundingClientRect().bottom ? el.textContent.trim() || el.tagName : null
        })
        if (text) covered.push(`${key}: ${text}`)
      }
    }
    expect(covered.length === 0, `focus is never fully under the header at ${name} px, tabbing both ways ${covered.join(' | ')}`)

    const small = await page.evaluate(() => [...document.querySelectorAll('a[href], button')]
      .filter((el) => !el.matches('a[href="#main"]') && el.checkVisibility({ visibilityProperty: true }))
      .filter((el) => { const box = el.getBoundingClientRect(); return box.width < 24 || box.height < 24 })
      .map((el) => el.textContent.trim() || el.getAttribute('aria-label')))
    expect(small.length === 0, `controls are at least 24 px at ${name} px ${small.join(' | ')}`)
  }

  // Motion on, as most visitors see it
  const motionContext = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const motion = await motionContext.newPage()
  await motion.goto(base, { waitUntil: 'networkidle' })
  const project = motion.locator('#projects li.reveal').first()
  expect(await project.evaluate((el) => el.classList.contains('reveal-pending')), 'sections below the screen wait to reveal')
  expect(await motion.locator('h2.reveal-pending, .reveal-pending h2, #contact .reveal-pending').count() === 0, 'headings and Contact never wait to reveal')
  await project.scrollIntoViewIfNeeded()
  await motion.waitForFunction(() => !document.querySelector('#projects li.reveal').classList.contains('reveal-pending'))
  expect(true, 'sections reveal when scrolled to')
  await motion.waitForSelector('canvas', { state: 'attached' })
  await motion.emulateMedia({ media: 'print' })
  expect(!(await motion.locator('canvas').isVisible()), 'the animated network never prints')
  await motion.emulateMedia({ media: 'screen' })
  const wasDark = await motion.evaluate(() => document.documentElement.classList.contains('dark'))
  await motion.getByRole('button', { name: /^Switch to/ }).click()
  await motion.waitForFunction(() => !document.documentElement.classList.contains('theme-switching'))
  const isDark = await motion.evaluate(() => document.documentElement.classList.contains('dark'))
  expect(isDark !== wasDark, 'theme button switches the theme')

  // Reduced motion turned on while the page is open
  const liveContext = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const live = await liveContext.newPage()
  await live.goto(base, { waitUntil: 'networkidle' })
  await live.waitForSelector('canvas', { state: 'attached' })
  await live.emulateMedia({ reducedMotion: 'reduce' })
  await live.waitForSelector('svg.network-fallback', { state: 'attached' })
  expect(await live.locator('canvas').count() === 0, 'turning on reduced motion swaps the network for the still one')
  const magnet = await live.locator('main .magnet').first().boundingBox()
  await live.mouse.move(magnet.x + magnet.width - 3, magnet.y + 3)
  await live.mouse.move(magnet.x + magnet.width - 2, magnet.y + 2, { steps: 2 })
  await live.waitForTimeout(100)
  expect(await live.locator('main .magnet-in').first().evaluate((el) => el.style.transform === ''), 'turning on reduced motion stops the button pull')
  expect(await live.evaluate(() => [...document.querySelectorAll('.reveal-pending:not(.result)')].every((el) => getComputedStyle(el).opacity === '1')), 'turning on reduced motion shows blocks still waiting to reveal')
  await liveContext.close()

  // Résumé download, from the page and the palette
  const downloadContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', acceptDownloads: true })
  const downloader = await downloadContext.newPage()
  await downloader.goto(base, { waitUntil: 'networkidle' })
  const [pageDownload] = await Promise.all([downloader.waitForEvent('download'), downloader.locator('main').getByRole('link', { name: /résumé/i }).click()])
  expect(pageDownload.suggestedFilename() === 'Nishant_Sharma_Resume.pdf', 'the résumé button downloads the PDF')
  await downloader.keyboard.press('Control+k')
  await downloader.locator('dialog[open] input').waitFor()
  await downloader.keyboard.type('résumé')
  const [paletteDownload] = await Promise.all([downloader.waitForEvent('download'), downloader.keyboard.press('Enter')])
  expect(paletteDownload.suggestedFilename() === 'Nishant_Sharma_Resume.pdf', 'the palette downloads the PDF')
  await downloadContext.close()

  // Command palette, by keyboard alone
  const paletteContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  const palette = await paletteContext.newPage()
  const paletteErrors = []
  palette.on('pageerror', (error) => paletteErrors.push(error.message))
  palette.on('console', (message) => message.type() === 'error' && paletteErrors.push(message.text()))
  await palette.goto(base, { waitUntil: 'networkidle' })
  expect(await palette.locator('dialog').count() === 0, 'palette code is not loaded before first open')
  const opener = palette.getByRole('button', { name: 'Search' })
  await opener.focus()
  await palette.keyboard.press('Control+k')
  const input = palette.locator('dialog[open] input')
  await input.waitFor()
  expect(await input.evaluate((el) => el === document.activeElement), 'Ctrl+K opens the palette with the search focused')
  expect(await palette.evaluate(() => document.querySelector('dialog').matches(':modal')), 'palette is a true modal')
  await palette.keyboard.press('Escape')
  await palette.waitForFunction(() => !document.querySelector('dialog[open]'))
  expect(await opener.evaluate((el) => el === document.activeElement), 'Escape closes the palette and returns focus')

  await palette.keyboard.press('Control+k')
  await input.waitFor()
  await palette.keyboard.type('capacity')
  await palette.keyboard.press('Enter')
  await palette.waitForFunction(() => window.location.hash === '#capacity-management')
  await palette.waitForTimeout(100)
  const landed = await palette.evaluate(() => {
    const box = document.getElementById('capacity-management').getBoundingClientRect()
    return box.top >= document.querySelector('header').getBoundingClientRect().bottom && box.top < window.innerHeight
  })
  expect(landed, 'Enter goes to a project, clear of the header')

  await palette.keyboard.press('Control+k')
  await input.waitFor()
  await palette.keyboard.type('kubernetes')
  await palette.keyboard.press('Enter')
  await palette.waitForFunction(() => window.location.hash === '#skills')
  expect(await palette.locator('.usage-skill').textContent() === 'Kubernetes', 'choosing a skill selects it in the explorer')

  const paletteDark = await palette.evaluate(() => document.documentElement.classList.contains('dark'))
  await palette.keyboard.press('Control+k')
  await input.waitFor()
  await palette.keyboard.type('switch to')
  await palette.keyboard.press('Enter')
  await palette.waitForFunction((dark) => document.documentElement.classList.contains('dark') !== dark, paletteDark)
  expect(true, 'the palette switches the theme')

  await palette.emulateMedia({ media: 'print' })
  expect(!(await opener.isVisible()), 'the search button never prints')
  await palette.emulateMedia({ media: 'screen' })
  expect(paletteErrors.length === 0, `no console errors using the palette ${paletteErrors.join(' | ')}`)

  const tablet = await open(768, 1024)
  expect((await overflow(tablet.page)) === 0, 'no sideways scrolling at 768 px')
}

async function expectHidden(page) {
  const focusable = await page.locator('#mobile-menu a').first().evaluate((el) => getComputedStyle(el).visibility)
  expect(focusable === 'hidden', 'closed menu links cannot be focused')
}

// Printed résumé
const pdf = await phone.page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true })
const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length
expect(pages > 0 && pages <= BUDGET.maxPrintPages, `résumé prints on ${pages} A4 pages (budget ${BUDGET.maxPrintPages})`)

const experience = readFileSync('app/data/experience.ts', 'utf8')
const printNames = [...experience.matchAll(/^\s*(?:title|company): '([^']+)'/gm)].map((match) => match[1])
await phone.page.emulateMedia({ media: 'print' })
const missing = await phone.page.evaluate((names) => {
  const visible = []
  const walker = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    if (walker.currentNode.parentElement.checkVisibility({ opacityProperty: true, visibilityProperty: true })) visible.push(walker.currentNode.textContent)
  }
  return names.filter((name) => !visible.some((text) => text.includes(name)))
}, printNames)
expect(printNames.length > 0 && missing.length === 0, `every role and earlier company is visible in print (${printNames.length} checked) ${missing.join(' | ')}`)

// Blocked storage throws on access, as it does with a browser's strictest privacy settings
const blockedContext = await browser.newContext({ reducedMotion: 'reduce' })
const blocked = await blockedContext.newPage()
const blockedErrors = []
blocked.on('pageerror', (error) => blockedErrors.push(error.message))
await blocked.addInitScript(() => {
  Object.defineProperty(window, 'localStorage', {
    get() {
      throw new DOMException('denied', 'SecurityError')
    },
  })
})
await blocked.goto(base, { waitUntil: 'networkidle' })
expect(blockedErrors.length === 0 && (await blocked.locator('#experience').count()) === 1, `the page works with storage blocked ${blockedErrors.join(' | ')}`)
const blockedToggle = blocked.getByRole('button', { name: 'Switch to light mode' })
await blockedToggle.click()
expect(await blocked.getByRole('button', { name: 'Switch to dark mode' }).count() === 1, 'the theme switches with storage blocked')
await blockedContext.close()

// Search on the 404 page has no sections to jump to, so it goes to the home page
const missingContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
const missingPage = await missingContext.newPage()
await missingPage.goto(new URL('/no-such-page', base).href, { waitUntil: 'networkidle' })
await missingPage.getByRole('button', { name: 'Search' }).click()
await missingPage.getByRole('combobox').fill('Experience')
await missingPage.keyboard.press('Enter')
await missingPage.waitForURL('**/#experience')
expect(await missingPage.locator('#experience').count() === 1, 'search on the 404 page opens the section on the home page')
await missingPage.waitForFunction(() => document.querySelectorAll('[data-ticks] .scale-x-100').length === 1, null, { timeout: 3000 }).catch(() => {})
expect(await missingPage.locator('[data-ticks] .scale-x-100').count() === 1, 'the header follows sections after leaving the 404 page')
await missingContext.close()

await browser.close()
server.close()
if (failures.length) {
  console.error(`\n${failures.length} check(s) failed`)
  process.exit(1)
}
