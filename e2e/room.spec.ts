import { expect, test, type Page } from '@playwright/test'

// Must match TRACK in lib/stations.ts: hold 1, transition 1.5, five stations.
const HOLD = 1
const TRANSITION = 1.5
const STATIONS = 5

/** scrollY at the middle of station i's hold, as jumpTo computes it. */
async function holdTarget(page: Page, i: number) {
  const total = STATIONS * HOLD + (STATIONS - 1) * TRANSITION
  const progress = (i * (HOLD + TRANSITION) + HOLD / 2) / total
  return page.evaluate((p) => {
    const room = document.getElementById('room')!
    return room.getBoundingClientRect().top + scrollY + p * (room.offsetHeight - innerHeight)
  }, progress)
}

async function expectAtStation(page: Page, i: number) {
  const target = await holdTarget(page, i)
  await expect
    .poll(() => page.evaluate(() => scrollY), { timeout: 5000 })
    .toBeGreaterThan(target - 4)
  await expect.poll(() => page.evaluate(() => scrollY), { timeout: 5000 }).toBeLessThan(target + 4)
}

test.describe('controller', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
  })

  test('pressing 3 jumps to the whiteboard', async ({ page }) => {
    await page.keyboard.press('3')
    await expectAtStation(page, 3)
  })

  test('the Projects button jumps to the monitor', async ({ page }) => {
    await page.getByRole('button', { name: 'Projects' }).click()
    await expectAtStation(page, 2)
  })

  test('typing a number into a field does not jump', async ({ page }) => {
    await page.evaluate(() => {
      const input = document.createElement('input')
      input.id = 'probe'
      document.body.prepend(input)
    })
    await page.locator('#probe').focus()
    const before = await page.evaluate(() => scrollY)
    await page.keyboard.type('4')
    await page.waitForTimeout(1500)
    expect(await page.evaluate(() => scrollY)).toBe(before)
  })

  test('Options downloads the résumé', async ({ page }) => {
    const link = page.locator('[data-controller]').getByRole('link', { name: 'Download résumé' })
    await expect(link).toHaveAttribute('href', '/resume.pdf')
    await expect(link).toHaveAttribute('download', 'Nishant_Sharma_Resume.pdf')
  })

  test('every controller target is at least 44×44', async ({ page }) => {
    const targets = page.locator('[data-controller] button, [data-controller] a')
    await expect(targets).toHaveCount(5)
    for (const box of await Promise.all((await targets.all()).map((t) => t.boundingBox()))) {
      expect(box!.width).toBeGreaterThanOrEqual(44)
      expect(box!.height).toBeGreaterThanOrEqual(44)
    }
  })
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('hides the controller', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('[data-controller]')).toBeHidden()
  })
})
