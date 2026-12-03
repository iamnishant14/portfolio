import { expect, test, type Page } from '@playwright/test'

const sections = ['#room', '#work', '#experience', '#skills', '#contact']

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
  await page.goto('/?live=0')

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Nishant\s*Sharma/)
  for (const id of sections) await expect(page.locator(id)).toBeAttached()
  await expect(page.getByRole('button', { name: /Switch to (light|dark) theme/ })).toBeVisible()

  // Let the room load its first frames, then scroll the page.
  await page.waitForTimeout(2000)
  await page.locator('#contact').scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)
  expect(errors).toEqual([])
})

test('the theme switch flips the theme and remembers it', async ({ page }) => {
  await page.goto('/?live=0')
  const html = page.locator('html')
  // The server renders the dark-theme label; wait for hydration so the label and click are live.
  await expect(html).toHaveAttribute('data-room', 'live')
  const toggle = page.getByRole('button', { name: /Switch to (light|dark) theme/ })
  const shown = await page.evaluate(() =>
    matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark',
  )
  const target = shown === 'light' ? 'dark' : 'light'

  await toggle.click()
  await expect(html).toHaveAttribute('data-theme', target)

  await page.reload()
  await expect(html).toHaveAttribute('data-theme', target)
  await expect(toggle).toHaveAttribute('aria-label', new RegExp(`Switch to (?!${target})`))
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  // No scrub and no autoplay (DESIGN.md, Motion), so two frames a second apart match.
  test('shows the name at once and holds the room still', async ({ page }) => {
    const errors = watchErrors(page)
    await page.goto('/?live=0')

    await expect(page.locator('[data-station="couch"] h1')).toBeVisible()
    await page.waitForTimeout(2500)
    const first = await page.screenshot()
    await page.waitForTimeout(1000)
    expect((await page.screenshot()).equals(first)).toBe(true)
    expect(errors).toEqual([])
  })
})
