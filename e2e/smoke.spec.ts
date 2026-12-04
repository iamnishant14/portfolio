import { expect, test, type Page } from '@playwright/test'

const sections = ['#top', '#work', '#experience', '#skills', '#contact']

/** Collects console errors and uncaught exceptions for the page's lifetime. */
function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('pageerror', (e) => errors.push(e.message))
  return errors
}

test('renders every section without errors or sideways scroll', async ({ page }) => {
  const errors = watchErrors(page)
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Nishant\s*Sharma/)
  for (const id of sections) await expect(page.locator(id)).toBeAttached()
  await expect(page.getByRole('button', { name: /Switch to (light|dark) theme/ })).toBeVisible()

  // Let the intro and the idle-time 3D mount finish, then scroll the page.
  await page.waitForTimeout(2000)
  await page.locator('#contact').scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)
  expect(errors).toEqual([])
})

/** Aborts every script chunk whose source contains `marker`. */
async function blockChunk(page: Page, marker: string) {
  const blocked: string[] = []
  await page.route('**/_next/static/chunks/*.js', async (route) => {
    const response = await route.fetch()
    if (!(await response.text()).includes(marker)) return route.fulfill({ response })
    blocked.push(route.request().url())
    return route.abort()
  })
  return blocked
}

// `uPull` is a uniform in the scene; `mipmapBlur` only ships with the bloom.
for (const [part, marker] of [
  ['scene', 'uPull'],
  ['bloom', 'mipmapBlur'],
] as const) {
  test(`keeps the page when the 3D ${part} fails to load`, async ({ page, colorScheme }) => {
    const width = page.viewportSize()?.width ?? 0
    test.skip(part === 'bloom' && (colorScheme !== 'dark' || width <= 720), 'no bloom here')
    const blocked = await blockChunk(page, marker)
    await page.goto('/')

    await expect.poll(() => blocked.length).toBeGreaterThan(0)
    await page.waitForTimeout(1000)
    await expect(page.locator('#hero-name')).toBeVisible()
    await expect(page.locator('html')).not.toHaveAttribute('data-field', 'live')
  })
}

test('the theme switch flips the theme and remembers it', async ({ page }) => {
  await page.goto('/')
  const html = page.locator('html')
  const toggle = page.getByRole('button', { name: /Switch to (light|dark) theme/ })
  const target = (await toggle.getAttribute('aria-label'))?.includes('light') ? 'light' : 'dark'

  await toggle.click()
  await expect(html).toHaveAttribute('data-theme', target)

  await page.reload()
  await expect(html).toHaveAttribute('data-theme', target)
  await expect(toggle).toHaveAttribute('aria-label', new RegExp(`Switch to (?!${target})`))
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  // The field still mounts, but holds the sphere and redraws only on scroll
  // (DESIGN.md, 3D field), so two frames a second apart match.
  test('shows the name at once and holds the field still', async ({ page }) => {
    const errors = watchErrors(page)
    await page.goto('/')

    await expect(page.locator('html')).not.toHaveAttribute('data-motion')
    await expect(page.locator('#hero-name')).toBeVisible()
    await page.waitForTimeout(2500)
    const first = await page.screenshot()
    await page.waitForTimeout(1000)
    expect((await page.screenshot()).equals(first)).toBe(true)
    expect(errors).toEqual([])
  })

  test('keeps the field still when the pointer moves', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-field', 'live')
    await page.waitForTimeout(2500)
    const first = await page.screenshot()

    // The field renders on demand here, so scroll to make it draw new frames.
    await page.mouse.move((page.viewportSize()?.width ?? 0) - 5, 800)
    for (let i = 0; i < 12; i++) {
      await page.evaluate((y) => scrollTo(0, y), i % 2 ? 0 : 2)
      await page.waitForTimeout(100)
    }
    await page.waitForTimeout(800)
    expect((await page.screenshot()).equals(first)).toBe(true)
  })
})
