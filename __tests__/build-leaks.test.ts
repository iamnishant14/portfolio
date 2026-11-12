import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { pdfText, PHONE_PATTERN, root } from './helpers'

const out = path.join(root, 'out')
const TEXT_FILES = /\.(html|txt|json|xml|js|css|svg|webmanifest)$/

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const file = path.join(dir, name)
    return statSync(file).isDirectory() ? walk(file) : [file]
  })
}

/** Visible text of an HTML page: scripts, styles and tags removed. */
function visibleText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
}

describe('private details never ship', () => {
  it('keeps NishantResume.pdf out of public/', () => {
    expect(existsSync(path.join(root, 'public/NishantResume.pdf'))).toBe(false)
  })

  it('keeps the phone number out of the published résumé', () => {
    expect(pdfText(path.join(root, 'public/resume.pdf'))).not.toMatch(PHONE_PATTERN)
  })

  const built = existsSync(out)
  const describeBuild = built ? describe : describe.skip
  if (!built) console.warn('out/ is missing: run `npm run build` to test the build output.')

  describeBuild('in the static build (out/)', () => {
    const files = built ? walk(out) : []

    it('has no file named NishantResume.pdf and no link to one', () => {
      for (const file of files) {
        expect(path.basename(file)).not.toBe('NishantResume.pdf')
        if (TEXT_FILES.test(file)) {
          expect({ file, leaks: readFileSync(file, 'utf8').includes('NishantResume') }).toEqual({
            file,
            leaks: false,
          })
        }
      }
    })

    it('shows no phone number in any page', () => {
      for (const file of files.filter((f) => f.endsWith('.html'))) {
        const match = visibleText(readFileSync(file, 'utf8')).match(PHONE_PATTERN)
        expect({ file, match: match?.[0] ?? null }).toEqual({ file, match: null })
      }
    })

    it('has no tel: link anywhere', () => {
      for (const file of files.filter((f) => TEXT_FILES.test(f))) {
        expect({ file, tel: /href=["']tel:/i.test(readFileSync(file, 'utf8')) }).toEqual({
          file,
          tel: false,
        })
      }
    })
  })
})
