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
import { neighbourText, neighbours } from '../lib/skill-graph'
import { STATIONS, TRACK, progressFor } from '../lib/stations'

const SKILLS = skillGroups.flatMap((g) => g.skills)

/** scrollY at the middle of station i's hold, as jumpTo computes it. */
async function holdTarget(page: Page, i: number) {
  const progress = progressFor(i, STATIONS.length, TRACK)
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
    await page.goto('/?live=0')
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
    await page.goto('/?live=0')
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
    await page.goto('/?live=0')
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

  test('a number key does not jump while a panel is open', async ({ page }) => {
    await page.keyboard.press('4')
    await expectAtStation(page, 4)
    const door = page.locator('[data-station="door"]')
    test.skip((await door.getAttribute('data-compact')) === null, 'door reads in place here')
    await openStation(page, 'door')
    await expect(door.locator('dialog[open]')).toBeVisible()
    const before = await page.evaluate(() => scrollY)
    await page.keyboard.press('1')
    await page.waitForTimeout(1500)
    expect(await page.evaluate(() => scrollY)).toBe(before)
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
    await page.goto('/?live=0')
    await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
    await page.keyboard.press('3')
    await expect.poll(() => focusedStation(page)).toBe('whiteboard')
  })
})

test.describe('plain version without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('holds every fact', async ({ page }) => {
    await page.goto('/?live=0')
    const plain = page.locator('#plain')
    const facts = [
      ...roles.map((r) => r.title),
      ...earlierRoles.map((r) => r.title),
      ...projects.map((p) => p.title),
      ...SKILLS,
      ...education.map((e) => e.degree),
      ...languages.map((l) => l.name),
      ...recognition,
    ]
    const text = await plain.innerText()
    for (const fact of facts) expect(text).toContain(fact)
  })

  test('shows the couch and hides the other overlays', async ({ page }) => {
    await page.goto('/?live=0')
    await expect(page.locator('[data-station="couch"] h1')).toBeVisible()
    for (const id of ['tv', 'monitor', 'whiteboard', 'door']) {
      await expect(page.locator(`[data-station="${id}"]`)).toBeHidden()
    }
  })

  test('the skip link goes to the plain version', async ({ page }) => {
    await page.goto('/?live=0')
    await expect(page.getByRole('link', { name: 'Skip to plain version' })).toHaveAttribute(
      'href',
      '#plain',
    )
  })
})

test.describe('review focus', () => {
  test('a jump right after load still draws a frame', async ({ page }) => {
    await page.goto('/?live=0')
    await page.keyboard.press('4')
    await expect
      .poll(() =>
        page.evaluate(() => {
          const canvas = document.querySelector<HTMLCanvasElement>('#room canvas')!
          const ctx = canvas.getContext('2d')!
          const { width: w, height: h } = canvas
          return [
            [w / 4, h / 4],
            [w / 2, h / 2],
            [(3 * w) / 4, (3 * h) / 4],
          ].every(([x, y]) => ctx.getImageData(x!, y!, 1, 1).data[3]! > 0)
        }),
      )
      .toBe(true)
  })

  test('turning to portrait keeps a frame on screen until a portrait frame loads', async ({
    page,
  }) => {
    await page.route(/\/room\/portrait\//, (route) => route.abort())
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/?live=0')
    await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
    await page.setViewportSize({ width: 390, height: 844 })
    await expect
      .poll(() =>
        page.evaluate(() => {
          const canvas = document.querySelector<HTMLCanvasElement>('#room canvas')!
          if (canvas.width !== Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, 2)))
            return 'not laid out'
          const ctx = canvas.getContext('2d')!
          return ctx.getImageData(canvas.width / 2, canvas.height / 2, 1, 1).data[3]! > 0
        }),
      )
      .toBe(true)
  })

  test('scrolling during a jump still lands on the station and moves focus', async ({ page }) => {
    await page.goto('/?live=0')
    await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
    await page.keyboard.press('3')
    await page.waitForTimeout(200)
    await page.mouse.move(640, 400)
    await page.mouse.wheel(0, -400)
    await expectAtStation(page, 3)
    await expect.poll(() => focusedStation(page)).toBe('whiteboard')
  })

  test('turning to portrait swaps the frames and keeps the TV overlay on its quad', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/?live=0')
    await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
    await page.keyboard.press('1')
    await expectAtStation(page, 1)

    const portrait = page.waitForRequest(/\/room\/portrait\//)
    await page.setViewportSize({ width: 390, height: 844 })
    await portrait

    const gap = () =>
      page.evaluate(async () => {
        const m = await (await fetch('/room/manifest.json')).json()
        const canvas = document.querySelector<HTMLCanvasElement>('#room canvas')!
        const vw = canvas.clientWidth
        const vh = canvas.clientHeight
        const scale = Math.max(vw / m.portrait.width, vh / m.portrait.height)
        const ox = (vw - m.portrait.width * scale) / 2
        const oy = (vh - m.portrait.height * scale) / 2
        const pts = (m.stations[1].quad.portrait as number[][]).map(([x, y]) => [
          x! * scale + ox,
          y! * scale + oy,
        ])
        const xs = pts.map((p) => p[0]!)
        const ys = pts.map((p) => p[1]!)
        const c = canvas.getBoundingClientRect()
        const r = document.querySelector('[data-station="tv"]')!.getBoundingClientRect()
        return Math.max(
          Math.abs(r.left - c.left - Math.min(...xs)),
          Math.abs(r.right - c.left - Math.max(...xs)),
          Math.abs(r.top - c.top - Math.min(...ys)),
          Math.abs(r.bottom - c.top - Math.max(...ys)),
        )
      })
    await expect.poll(gap).toBeLessThanOrEqual(2)
  })

  test('a small height-only resize still resizes the canvas', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/?live=0')
    await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
    await page.setViewportSize({ width: 1280, height: 860 })
    await expect
      .poll(() =>
        page.evaluate(() => {
          const canvas = document.querySelector<HTMLCanvasElement>('#room canvas')!
          const dpr = Math.min(devicePixelRatio || 1, 2)
          return canvas.height - Math.round(canvas.clientHeight * dpr)
        }),
      )
      .toBe(0)
  })

  for (const id of ['experience', 'contact']) {
    test(`a link to #${id} lands on that section`, async ({ page }) => {
      await page.goto(`/?live=0#${id}`)
      await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
      await expect(page.locator(`#${id}`)).toBeInViewport()
      await page.waitForTimeout(1000)
      await expect(page.locator(`#${id}`)).toBeInViewport()
    })
  }
})

test.describe('review focus with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('a jump is instant and only station frames load', async ({ page }) => {
    const frames: string[] = []
    page.on('request', (r) => {
      const m = r.url().match(/\/room\/\w+\/(\d+)\.webp$/)
      if (m) frames.push(m[1]!)
    })
    await page.goto('/?live=0')
    await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
    const target = await holdTarget(page, 2)
    const ms = await page.evaluate(async (t) => {
      const start = performance.now()
      document.dispatchEvent(new KeyboardEvent('keydown', { key: '2', bubbles: true }))
      while (Math.abs(scrollY - t) > 4) {
        if (performance.now() - start > 1000) return Infinity
        await new Promise(requestAnimationFrame)
      }
      return performance.now() - start
    }, target)
    expect(ms).toBeLessThan(100)
    await page.waitForTimeout(1000)
    expect(new Set(frames)).toEqual(new Set(['0000', '0024', '0048', '0072', '0096']))
  })
})

test('phones never load the live room', async ({ page }) => {
  test.skip(page.viewportSize()?.width !== 390, 'phone project only')
  const urls: string[] = []
  page.on('request', (r) => urls.push(r.url()))
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
  const end = await page.evaluate(() => {
    const room = document.getElementById('room')!
    return room.getBoundingClientRect().top + scrollY + room.offsetHeight - innerHeight
  })
  for (let y = 0; y <= end; y += 400) {
    await page.evaluate((v) => scrollTo(0, v), y)
    await page.waitForTimeout(50)
  }
  await page.evaluate((v) => scrollTo(0, v), end)
  await page.waitForTimeout(1000)
  expect(urls.filter((u) => /\/room\/room\.glb|\/basis\//.test(u))).toEqual([])
  expect(await page.evaluate(() => document.documentElement.dataset.roomMode)).toBeUndefined()
})

type Loc = ReturnType<Page['locator']>

async function expectReactPicked(scope: Loc) {
  await expect(scope.locator('[data-skill-neighbours]')).toHaveText(neighbourText('React'))
  for (const name of ['React', ...neighbours('React')]) {
    await expect(scope.locator(`[data-skill="${name}"]`)).toHaveAttribute('data-lit', 'on')
  }
  await expect(scope.locator('[data-lit="off"]')).toHaveCount(
    SKILLS.length - neighbours('React').length - 1,
  )
  await expect(scope.locator('[aria-pressed="true"]')).toHaveCount(1)
  await expect(scope.locator('[data-skill="React"]')).toHaveAttribute('aria-pressed', 'true')
}

test.describe('whiteboard graph', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/?live=0')
    await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
    await page.keyboard.press('3')
  })

  test('draws every skill', async ({ page }) => {
    const wb = await openStation(page, 'whiteboard')
    await expect(wb.locator('svg')).toHaveCount(1)
    await expect(wb.locator('[data-skill]')).toHaveCount(SKILLS.length)
    await expect(wb.locator('[data-skill][data-lit]')).toHaveCount(0)
    const duration = await wb
      .locator('[data-skill="React"]')
      .evaluate((el) => getComputedStyle(el).transitionDuration)
    expect(duration).toContain('0.2s')
  })

  test('pick lights neighbours', async ({ page }) => {
    const wb = await openStation(page, 'whiteboard')
    await wb.locator('[data-skill="React"]').click()
    await expectReactPicked(wb)
  })

  test('second pick clears', async ({ page }) => {
    const wb = await openStation(page, 'whiteboard')
    await wb.locator('[data-skill="React"]').click()
    await wb.locator('[data-skill="React"]').click()
    await expect(wb.locator('[data-skill][data-lit]')).toHaveCount(0)
    await expect(wb.locator('[data-skill-neighbours]')).toHaveText('')
    await expect(wb.locator('[data-skill="React"]')).toHaveAttribute('aria-pressed', 'false')
  })

  test('keyboard pick', async ({ page }) => {
    const wb = await openStation(page, 'whiteboard')
    await wb.locator('[data-skill="React"]').focus()
    await page.keyboard.press('Space')
    await expectReactPicked(wb)
  })

  test.describe('reduced motion', () => {
    test.use({ reducedMotion: 'reduce' })

    test('node transitions are off', async ({ page }) => {
      const wb = await openStation(page, 'whiteboard')
      const duration = await wb
        .locator('[data-skill="React"]')
        .evaluate((el) => getComputedStyle(el).transitionDuration)
      expect(duration).toBe('0s')
    })
  })

  test('sr-only list keeps all skills', async ({ page }) => {
    const wb = await openStation(page, 'whiteboard')
    expect(await wb.locator('.sr-only h3').allTextContents()).toEqual(
      skillGroups.map((g) => g.title),
    )
    expect(await wb.locator('.sr-only li').allTextContents()).toEqual(SKILLS)
  })
})

test.describe('whiteboard graph on a phone', () => {
  test('compact panel on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/?live=0')
    await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
    await page.keyboard.press('3')
    await expect(page.locator('[data-station="whiteboard"]')).toHaveAttribute('data-compact')
    await openStation(page, 'whiteboard')
    const dialog = page.locator('dialog[open]')
    await dialog.locator('[data-skill="React"]').click()
    await expectReactPicked(dialog)
  })
})
