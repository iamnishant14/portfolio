import { expect, test, type Page } from '@playwright/test'
import {
  earlierRoles,
  education,
  languages,
  person,
  projects,
  recognition,
  roles,
  skillGroups,
} from '../content/site'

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
    await page.locator('[data-controller]').getByRole('button', { name: 'Projects' }).click()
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

/** The station's overlay; opens its panel first when it is too small to read in place. */
async function openStation(page: Page, id: string) {
  const station = page.locator(`[data-station="${id}"]`)
  await expect(station).toHaveAttribute('data-active')
  if ((await station.getAttribute('data-compact')) !== null) {
    await station.locator('[data-overlay-label]').click()
  }
  return station
}

const focusedStation = (page: Page) =>
  page.evaluate(() =>
    document.activeElement?.closest('[data-station]')?.getAttribute('data-station'),
  )

test.describe('station overlays', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
  })

  test('the page has one h1, the name', async ({ page }) => {
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('h1')).toHaveText(/^\s*Nishant\s+Sharma\s*$/)
  })

  test('no id appears twice', async ({ page }) => {
    const dupes = await page.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map((el) => el.id)
      return ids.filter((id, i) => ids.indexOf(id) !== i)
    })
    expect(dupes).toEqual([])
  })

  test('only the active overlay is interactive', async ({ page }) => {
    await expect(page.locator('[data-station="couch"]')).toHaveAttribute('data-active')
    await expect(page.locator('[data-station="couch"]')).not.toHaveAttribute('inert')
    for (const id of ['tv', 'monitor', 'whiteboard', 'door']) {
      await expect(page.locator(`[data-station="${id}"]`)).toHaveAttribute('inert')
    }
  })

  test('every overlay is pinned onto its object', async ({ page }) => {
    for (const id of ['couch', 'tv', 'monitor', 'whiteboard', 'door']) {
      await expect(page.locator(`[data-station="${id}"]`)).toHaveAttribute(
        'style',
        /matrix3d\((?!.*NaN)/,
      )
    }
  })

  test('a jump moves focus into the station', async ({ page }) => {
    await page.keyboard.press('3')
    await expectAtStation(page, 3)
    await expect(page.locator('[data-station="whiteboard"]')).toHaveAttribute('data-active')
    await expect.poll(() => focusedStation(page)).toBe('whiteboard')
  })

  test('Season 3 lists every Technical Team Lead highlight', async ({ page }) => {
    await page.keyboard.press('1')
    await expectAtStation(page, 1)
    const tv = await openStation(page, 'tv')
    await tv.getByText(/^Season 3 ·/).click()
    const lead = roles.find((r) => r.title === 'Technical Team Lead')!
    for (const h of lead.highlights) await expect(tv.getByText(h.text)).toBeVisible()
  })

  test('the door holds the shuttle and social links', async ({ page }) => {
    await page.keyboard.press('4')
    await expectAtStation(page, 4)
    const door = await openStation(page, 'door')
    await expect(door.getByRole('link', { name: 'Hit the shuttle to email me' })).toHaveAttribute(
      'href',
      `mailto:${person.email}`,
    )
    for (const s of person.social) {
      const link = door.getByRole('link', { name: s.label })
      await expect(link).toHaveAttribute('href', s.href)
      await expect(link).toHaveAttribute('target', '_blank')
      await expect(link).toHaveAttribute('rel', /noopener/)
    }
    await expect(page.locator('form')).toHaveCount(0)
  })

  test('opening a message shows its outcome', async ({ page }) => {
    await page.keyboard.press('2')
    await expectAtStation(page, 2)
    const monitor = await openStation(page, 'monitor')
    const project = projects[0]!
    await monitor.getByText(new RegExp(`· ${project.title}$`)).click()
    await expect(monitor.getByText(project.outcome)).toBeVisible()
  })
})

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('a jump still moves focus into the station', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
    await page.keyboard.press('3')
    await expect.poll(() => focusedStation(page)).toBe('whiteboard')
  })
})

test.describe('plain version without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('holds every fact', async ({ page }) => {
    await page.goto('/')
    const plain = page.locator('#plain')
    const facts = [
      ...roles.map((r) => r.title),
      ...earlierRoles.map((r) => r.title),
      ...projects.map((p) => p.title),
      ...skillGroups.flatMap((g) => g.skills),
      ...education.map((e) => e.degree),
      ...languages.map((l) => l.name),
      ...recognition,
    ]
    const text = await plain.innerText()
    for (const fact of facts) expect(text).toContain(fact)
  })

  test('shows the couch and hides the other overlays', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('[data-station="couch"] h1')).toBeVisible()
    for (const id of ['tv', 'monitor', 'whiteboard', 'door']) {
      await expect(page.locator(`[data-station="${id}"]`)).toBeHidden()
    }
  })

  test('the skip link goes to the plain version', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('link', { name: 'Skip to plain version' })).toHaveAttribute(
      'href',
      '#plain',
    )
  })
})
