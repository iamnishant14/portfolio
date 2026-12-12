import { expect, test } from '@playwright/test'

const CHROME = ['#tv', '#top', '#dualsense']

function intersects(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y
}

async function assertChromeDisjoint(page: import('@playwright/test').Page) {
  const boxes = await Promise.all(CHROME.map((sel) => page.locator(sel).boundingBox()))
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      expect(intersects(boxes[i]!, boxes[j]!)).toBe(false)
    }
  }
}

async function assertMobileStack(page: import('@playwright/test').Page) {
  const topBox = await page.locator('#top').boundingBox()
  const dsBox = await page.locator('#dualsense').boundingBox()
  expect(topBox!.y + topBox!.height).toBeLessThanOrEqual(dsBox!.y - 8)
}

async function assertFaceButtonsDisjoint(page: import('@playwright/test').Page) {
  const labels = [
    'Experience on the TV',
    'Projects on the TV',
    'Skills on the TV',
    'Contact on the TV',
  ]
  const boxes = await Promise.all(
    labels.map((name) => page.getByRole('button', { name }).boundingBox()),
  )
  for (let i = 0; i < boxes.length; i++) {
    expect(boxes[i]).toBeTruthy()
    for (let j = i + 1; j < boxes.length; j++) {
      expect(intersects(boxes[i]!, boxes[j]!)).toBe(false)
    }
  }
}

async function assertCompactDock(page: import('@playwright/test').Page) {
  await expect(page.locator('#room-station-dock')).toBeVisible()
  await expect(page.locator('#station-monitor-compact-trigger')).toBeVisible()
  await expect(page.locator('#station-whiteboard-compact-trigger')).toBeVisible()
  await expect(page.locator('#station-door-compact-trigger')).toBeVisible()
  await expect(page.locator('#station-monitor-dialog')).toBeHidden()
  await expect(page.locator('#station-whiteboard-dialog')).toBeHidden()
  await expect(page.locator('#station-door-dialog')).toBeHidden()

  await page.locator('#station-monitor-compact-trigger').click()
  await expect(page.locator('#station-monitor-dialog')).toBeVisible()
  await expect(page.locator('#station-monitor-dialog #station-monitor')).toContainText(/topic=/)
  await expect(page.locator('#station-monitor-dialog')).toContainText('topic=personal-project')
  await page.getByRole('button', { name: 'Close' }).first().click()

  await page.locator('#station-whiteboard-compact-trigger').click()
  await expect(page.locator('#station-whiteboard-dialog')).toBeVisible()
  await expect(page.locator('#station-whiteboard-dialog #station-whiteboard')).toBeVisible()
  await page.getByRole('button', { name: 'Close' }).first().click()

  await page.locator('#station-door-compact-trigger').click()
  await expect(page.locator('#station-door-dialog')).toBeVisible()
  await expect(page.locator('#station-door-dialog a[href^="mailto:"]')).toBeVisible()
  await page.getByRole('button', { name: 'Close' }).first().click()
}

test.describe('room static stage 8 layout A', () => {
  test('desktop 1280 — chrome, dock, channels', async ({ page }) => {
    // One-shot clear: sessionStorage survives reload so dismiss persist can be asserted.
    await page.addInitScript(() => {
      try {
        if (sessionStorage.getItem('e2e-coach-cleared') === '1') return
        localStorage.removeItem('room-fresh-coach')
        sessionStorage.setItem('e2e-coach-cleared', '1')
      } catch {
        /* ignore */
      }
    })
    await page.setViewportSize({ width: 1280, height: 720 })
    await page.goto('/')

    await expect(page.locator('html')).toHaveAttribute('data-look', 'idle')
    await expect(page.locator('nav#dualsense')).toBeVisible()

    for (const label of [
      'Experience on the TV',
      'Projects on the TV',
      'Skills on the TV',
      'Contact on the TV',
    ]) {
      await expect(page.getByRole('button', { name: label })).toBeVisible()
    }

    await assertChromeDisjoint(page)
    await assertFaceButtonsDisjoint(page)
    await assertCompactDock(page)

    await expect(page.locator('#top h1')).toBeVisible()
    await expect(page.locator('#top')).toContainText(/network observability/)

    await page.getByRole('button', { name: 'Projects on the TV' }).click()
    await expect(page.locator('#tv')).toContainText('topic=personal-project')
    await expect(page.locator('#tv')).toContainText('key=ai-desk')
    await expect(page.locator('#tv')).toContainText('topic=jpmorgan-chase-co')
    await expect(page.locator('#tv')).toContainText('key=blast-radius')
    await expect(page.locator('#tv')).not.toContainText('topic=blast-radius')

    await page.keyboard.press('3')
    await expect(page.locator('#tv [data-channel="skills"]')).toBeVisible()
    await expect(page.locator('#tv .tv-graph-pill').first()).toBeVisible()

    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)

    const coach = page.locator('.room-coach')
    await expect(coach).toBeVisible()
    await page.getByRole('button', { name: 'Dismiss coach' }).click()
    await expect(coach).toBeHidden()
    await page.reload()
    await expect(coach).toBeHidden()

    await expect(page.locator('#dualsense a[href$="/resume.pdf"]')).toHaveAttribute(
      'href',
      /\/resume\.pdf$/,
    )

    await page.getByRole('button', { name: 'Contact on the TV' }).click()
    await expect(page.locator('#tv a[href^="mailto:"]')).toBeVisible()
  })

  test('mobile 375 — chrome, stack, dock', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')

    await assertChromeDisjoint(page)
    await assertMobileStack(page)
    await assertCompactDock(page)
  })

  test('mobile 720 — stack only', async ({ page }) => {
    await page.setViewportSize({ width: 720, height: 540 })
    await page.goto('/')
    await assertMobileStack(page)
  })
})
