import { execFileSync } from 'node:child_process'
import path from 'node:path'

export const root = path.resolve(__dirname, '..')

/** Text of a PDF, with whitespace collapsed and typographic dashes made plain. */
export function pdfText(file: string): string {
  const raw = execFileSync('node', [path.join(root, 'scripts/pdf-text.mjs'), file], {
    encoding: 'utf8',
  })
  return normalise(raw)
}

export function normalise(text: string): string {
  return text
    .replace(/[‒-―−]/g, '-')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
}

/** Ten or more digits in a row, allowing spaces, dots, brackets, plus and dashes between them. */
export const PHONE_PATTERN = /(?:\d[\s().+-]*){10}/
