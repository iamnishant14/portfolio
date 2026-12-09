import { expect, test, type Page } from '@playwright/test'

const sections = ['#top', '#plain', '#work', '#experience', '#skills', '#contact']

/** Collects console errors and uncaught exceptions for the page's lifetime. */
function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('pageerror', (e) => errors.push(e.message))
  return errors
}

test('renders the name and every content section without errors or sideways scroll', async ({
  page,
}) => {
  const errors = watchErrors(page)
  await page.goto('/')

  await expect(page.locator('a[href="#plain"]')).toBeAttached()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Nishant\s*Sharma/)
  for (const id of sections) await expect(page.locator(id)).toBeAttached()
  await expect(page.getByRole('button', { name: /Switch to (light|dark) theme/ })).toBeVisible()

  await page.locator('#contact').scrollIntoViewIfNeeded()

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

  // Wait for client hydration so aria-label matches live theme (not SSR dark default).
  const initial = await page.evaluate(() => {
    const set = document.documentElement.dataset.theme
    if (set === 'light' || set === 'dark') return set
    return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })
  const target = initial === 'dark' ? 'light' : 'dark'
  await expect(toggle).toHaveAttribute('aria-label', `Switch to ${target} theme`)

  await toggle.click()
  await expect(html).toHaveAttribute('data-theme', target)

  await page.reload()
  await expect(html).toHaveAttribute('data-theme', target)
  await expect(toggle).toHaveAttribute('aria-label', new RegExp(`Switch to (?!${target})`))
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('shows the name at once', async ({ page }) => {
    const errors = watchErrors(page)
    await page.goto('/')

    await expect(page.locator('html')).not.toHaveAttribute('data-motion')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(errors).toEqual([])
  })
})
