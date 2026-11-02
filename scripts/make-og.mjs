// Regenerates public/og.png. Set PW_CHANNEL=chrome to use installed Chrome.
import { chromium } from 'playwright'

const html = `<!doctype html><body style="margin:0;width:1200px;height:630px;box-sizing:border-box;padding:80px;background:#14130F;color:#EDE9E1;display:flex;flex-direction:column;justify-content:space-between">
<div style="font:500 24px ui-monospace,Menlo,monospace;color:#A8A296">Technical Team Lead · JPMorgan Chase &amp; Co.</div>
<div style="font:400 76px/1.08 Georgia,serif;letter-spacing:-0.01em">Nishant builds full-stack platforms that catch problems sooner.</div>
<div style="width:96px;height:4px;background:#E8A07F"></div>
</body>`

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.screenshot({ path: 'public/og.png' })
await browser.close()
