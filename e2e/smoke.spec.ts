import { expect, test, type Page } from '@playwright/test'

/** Hybrid D spine — Stage 8 static page. */
const sections = ['#top', '#outcomes', '#cases', '#path', '#skills', '#contact']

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
  await expect(page.getByRole('link', { name: 'See outcomes' })).toBeVisible()

  await page.locator('#contact').scrollIntoViewIfNeeded()
  await page.waitForTimeout(300)

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)
  expect(errors).toEqual([])
})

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

  test('shows the name at once and keeps the field still', async ({ page }) => {
    const errors = watchErrors(page)
    await page.goto('/')

    await expect(page.locator('#hero-name')).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduce', {
      timeout: 5000,
    })
    await expect(page.locator('#hero-name .ch')).toHaveCount(0)
    await expect(page.locator('[data-field="still"]')).toBeAttached()
    await expect(page.locator('canvas')).toHaveCount(0)
    expect(errors).toEqual([])
  })
})
