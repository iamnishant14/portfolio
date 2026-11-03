// Regenerates public/og.png. Set PW_CHANNEL=chrome to use installed Chrome.
import { chromium } from 'playwright'

const html = `<!doctype html><body style="margin:0;width:1200px;height:630px;box-sizing:border-box;padding:80px;background:#0A0F14;color:#E8EEF2;font-family:ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;justify-content:space-between">
<div style="font:500 24px ui-monospace,Menlo,monospace;color:#93A4B1">Full-Stack Engineering Leader · JPMorgan Chase &amp; Co.</div>
<div style="font:500 70px/1.08 ui-sans-serif,system-ui,sans-serif;letter-spacing:-0.04em">Nishant designs and builds full-stack platforms that solve complex engineering challenges.</div>
<div style="width:96px;height:4px;background:#2DD4BF"></div>
</body>`

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.screenshot({ path: 'public/og.png' })
await browser.close()
