// Prints the text of a PDF on stdout. Tests call it to check content against the résumé.
// Usage: node scripts/pdf-text.mjs public/resume.pdf
import { readFile } from 'node:fs/promises'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'

const file = process.argv[2]
if (!file) {
  console.error('Usage: node scripts/pdf-text.mjs <file.pdf>')
  process.exit(1)
}

const data = new Uint8Array(await readFile(file))
const doc = await getDocument({ data, verbosity: 0 }).promise
const pages = []
for (let i = 1; i <= doc.numPages; i++) {
  const page = await doc.getPage(i)
  const content = await page.getTextContent()
  pages.push(content.items.map((item) => ('str' in item ? item.str : '')).join(' '))
}
process.stdout.write(pages.join('\n'))
