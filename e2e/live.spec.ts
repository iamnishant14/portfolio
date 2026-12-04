import { expect, test, type Page } from '@playwright/test'
import { person, projects } from '../content/site'
import { WARN } from '../lib/live'
import { STATIONS, TRACK, progressFor } from '../lib/stations'
import { neighbourText } from '../lib/skill-graph'

// Keys 1-4 jump to tv, monitor, whiteboard, door (app/room/keys.ts); the couch is the top of the page.
const KEY = { tv: '1', monitor: '2', whiteboard: '3', door: '4' } as const
type Station = 'couch' | keyof typeof KEY
const HOLD = 'html[data-room-mode="3d"]'
const projectId = projects[0]!.id

type Api = {
  tvEpisode(): number | null
  itemPoint(s: string, id: string): { x: number; y: number } | null
  hitRects(s: string): { w: number; h: number }[]
  loseContext(): void
}
declare global {
  interface Window {
    __liveRoom?: Api
  }
}

async function openLive(page: Page, path = '/?live=1') {
  await page.goto(path)
  await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
  await expect(page.locator(HOLD)).toBeAttached({ timeout: 15_000 })
}

/** Go to a station hold and wait until the live room shows it and its items are mapped. */
async function hold(page: Page, station: Station, item?: string) {
  if (station === 'couch') await page.evaluate(() => scrollTo(0, 0))
  else await page.keyboard.press(KEY[station])
  await expect(page.locator(HOLD)).toBeAttached({ timeout: 15_000 })
  if (item) {
    await expect
      .poll(
        () =>
          page.evaluate(
            ([s, id]) => {
              const p = window.__liveRoom?.itemPoint(s!, id!)
              return !!p && p.x > 0 && p.y > 0 && p.x < innerWidth && p.y < innerHeight
            },
            [station, item],
          ),
        { timeout: 15_000 },
      )
      .toBe(true)
    // The camera glides in and the render can lag the scroll under load: wait until the scroll has
    // stopped and the item is on screen and unmoved across two reads 200 ms apart. The monitor
    // ticker drifts sideways by design, so only its y is compared.
    const read = () =>
      page.evaluate(
        ([s, id]) => {
          const p = window.__liveRoom!.itemPoint(s!, id!)
          const on = !!p && p.x > 0 && p.y > 0 && p.x < innerWidth && p.y < innerHeight
          return { y: scrollY, p, on }
        },
        [station, item],
      )
    // The point can look settled before the jump has even started, so also wait for the scroll to
    // reach the middle of the hold (as jumpTo computes it).
    const target =
      station === 'couch'
        ? 0 // the couch hold starts at the top of the page
        : await page.evaluate(
            (p) => {
              const room = document.getElementById('room')!
              return (
                room.getBoundingClientRect().top + scrollY + p * (room.offsetHeight - innerHeight)
              )
            },
            progressFor(STATIONS.indexOf(station), STATIONS.length, TRACK),
          )
    let last: Awaited<ReturnType<typeof read>> | null = null
    await expect
      .poll(
        async () => {
          const now = await read()
          const prev = last
          last = now
          return (
            !!prev &&
            now.on &&
            prev.on &&
            now.y === prev.y &&
            Math.abs(now.y - target) <= 4 &&
            Math.abs(now.p!.y - prev.p!.y) <= 1 &&
            (station === 'monitor' || Math.abs(now.p!.x - prev.p!.x) <= 1)
          )
        },
        { timeout: 15_000, intervals: [200] },
      )
      .toBe(true)
  }
}

async function tapItem(page: Page, station: Station, id: string) {
  const p = await page.evaluate(([s, i]) => window.__liveRoom!.itemPoint(s!, i!), [station, id])
  expect(p).not.toBeNull()
  await page.mouse.move(p!.x, p!.y)
  await page.mouse.click(p!.x, p!.y)
}

const dialog = (page: Page, station: string) => page.locator(`[data-station="${station}"] dialog`)

/** The ticker messages drift by design and a slow page can click after one moved on: retry the tap. */
async function tapMessage(page: Page) {
  await expect(async () => {
    await tapItem(page, 'monitor', projectId)
    await expect(dialog(page, 'monitor')).toHaveJSProperty('open', true, { timeout: 1000 })
  }).toPass({ timeout: 10_000 })
}

function watchConsole(page: Page) {
  const warns: string[] = []
  const errors: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'warning' && m.text().startsWith(WARN)) warns.push(m.text())
    if (m.type() === 'error') errors.push(m.text())
  })
  return { warns, errors }
}

test('swaps to the live room at a hold', async ({ page }) => {
  await page.goto('/?live=1')
  await expect(page.locator('html')).toHaveAttribute('data-room', 'live')
  await page.keyboard.press('1')
  await expect(page.locator(HOLD)).toBeAttached({ timeout: 15_000 })
  await expect
    .poll(() =>
      page.evaluate(() => getComputedStyle(document.querySelector('[data-live]')!).opacity),
    )
    .toBe('1')
})

test('overlays stay in the accessibility tree', async ({ page }) => {
  await openLive(page)
  await hold(page, 'couch')
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
  await expect(page.getByRole('heading', { level: 1, name: 'Nishant Sharma' })).toHaveCount(1)
  const box = await page.locator('[data-station="couch"]').boundingBox()
  expect(box).not.toBeNull()
  expect(box!.width).toBeLessThanOrEqual(1)
  expect(box!.height).toBeLessThanOrEqual(1)
})

test('jumps focus the open button', async ({ page }) => {
  await openLive(page)
  const vp = page.viewportSize()!
  for (const [key, name] of [
    ['1', 'Open Experience'],
    ['2', 'Open Projects'],
    ['3', 'Open Skills'],
  ] as const) {
    await page.keyboard.press(key)
    const button = page.getByRole('button', { name })
    await expect(button).toBeVisible({ timeout: 15_000 })
    await expect(button).toBeFocused({ timeout: 15_000 })
    const box = (await button.boundingBox())!
    expect(box.x + box.width).toBeLessThanOrEqual(vp.width * 0.25)
    expect(box.y).toBeGreaterThanOrEqual(vp.height * 0.75)
  }
})

test('a jump pressed mid-jump still lands', async ({ page }) => {
  await openLive(page)
  await page.keyboard.press(KEY.whiteboard)
  await page.keyboard.press(KEY.door)
  await expect(page.locator('[data-station="door"] a[href^="mailto:"]')).toBeFocused({
    timeout: 15_000,
  })
})

test('tapping a message opens it', async ({ page }) => {
  await openLive(page)
  await hold(page, 'monitor', projectId)
  await tapMessage(page)
  const details = page.locator(`details[data-project="${projectId}"]`)
  await expect(details).toHaveJSProperty('open', true)
  await expect(details.locator('summary')).toBeFocused()
  await expect(details.getByText(projects[0]!.outcome)).toBeVisible()
})

test('TV card cycles and opens its season', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await openLive(page)
  await hold(page, 'tv', 'card')
  const episode = () => page.evaluate(() => window.__liveRoom!.tvEpisode())
  const first = await episode()
  await page.waitForTimeout(4500)
  await expect.poll(episode, { timeout: 3000 }).not.toBe(first)

  // Reduced motion pins the first episode (episodeAt); the media change can take a while to land.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(episode, { timeout: 5000 }).toBe(0)
  await page.waitForTimeout(5000)
  expect(await episode()).toBe(0)

  await tapItem(page, 'tv', 'card')
  await expect(dialog(page, 'tv')).toHaveJSProperty('open', true)
  await expect(page.locator('[data-station="tv"] details[open]')).toHaveCount(1)
})

test('tapping a node lists its neighbours', async ({ page }) => {
  await openLive(page)
  await hold(page, 'whiteboard', 'React')
  // nodes drift while the board settles, so retry the tap until it lands
  await expect(async () => {
    await tapItem(page, 'whiteboard', 'React')
    await expect(page.locator('[data-skill-neighbours]')).toHaveText(neighbourText('React'), {
      timeout: 1000,
    })
  }).toPass({ timeout: 10_000 })
  await expect(dialog(page, 'whiteboard')).toHaveJSProperty('open', true)
})

test('couch and door taps use the real links', async ({ page }) => {
  await openLive(page)
  await hold(page, 'couch', 'resume')
  const download = page.waitForEvent('download')
  await tapItem(page, 'couch', 'resume')
  expect((await download).url()).toContain(person.resume.href)

  await hold(page, 'door', 'mailto')
  await page.evaluate(() => {
    const a = document.querySelector<HTMLAnchorElement>('[data-station="door"] a[href^="mailto:"]')!
    a.addEventListener('click', (e) => {
      e.preventDefault()
      ;(window as unknown as { __mailClicked: boolean }).__mailClicked = true
    })
  })
  await tapItem(page, 'door', 'mailto')
  await expect
    .poll(() =>
      page.evaluate(() => (window as unknown as { __mailClicked?: boolean }).__mailClicked),
    )
    .toBe(true)
})

test('closing returns focus', async ({ page }) => {
  await openLive(page)
  await hold(page, 'monitor', projectId)
  await tapMessage(page)
  await page.keyboard.press('Escape')
  await expect(dialog(page, 'monitor')).toHaveJSProperty('open', false)
  await expect(page.getByRole('button', { name: 'Open Projects' })).toBeFocused()
})

test('hit targets are at least 24 px', async ({ page }) => {
  await openLive(page)
  const items = {
    couch: 'resume',
    tv: 'card',
    monitor: projectId,
    whiteboard: 'React',
    door: 'mailto',
  }
  for (const station of ['couch', 'tv', 'monitor', 'whiteboard', 'door'] as const) {
    await hold(page, station, items[station])
    const rects = await page.evaluate((s) => window.__liveRoom!.hitRects(s), station)
    expect(rects.length, station).toBeGreaterThan(0)
    for (const r of rects) {
      expect(r.w, station).toBeGreaterThanOrEqual(24)
      expect(r.h, station).toBeGreaterThanOrEqual(24)
    }
  }
  await hold(page, 'monitor', projectId)
  const p = (await page.evaluate((id) => window.__liveRoom!.itemPoint('monitor', id), projectId))!
  await page.mouse.move(p.x, p.y)
  await expect
    .poll(() =>
      page.evaluate(() => getComputedStyle(document.querySelector('[data-live] canvas')!).cursor),
    )
    .toBe('pointer')
})

test('a missing room falls back to frames', async ({ page }) => {
  await page.route('**/room/room.glb', (r) => r.fulfill({ status: 404 }))
  const { warns, errors } = watchConsole(page)
  await page.goto('/?live=1')
  await page.waitForTimeout(5000)
  expect(await page.evaluate(() => document.documentElement.dataset.roomMode)).toBeUndefined()
  // the frames canvas has drawn something
  expect(
    await page.evaluate(() => {
      const c = document.querySelector<HTMLCanvasElement>('#room canvas:not([data-live] canvas)')!
      const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data
      return d.some((v) => v !== 0)
    }),
  ).toBe(true)
  expect(warns).toHaveLength(1)
  // the browser logs its own "Failed to load resource" error for the 404: not ours
  expect(errors.filter((e) => !e.startsWith('Failed to load resource'))).toEqual([])
})

test('context loss falls back', async ({ page }) => {
  const { warns } = watchConsole(page)
  await openLive(page)
  await page.evaluate(() => window.__liveRoom!.loseContext())
  await expect
    .poll(() => page.evaluate(() => document.documentElement.dataset.roomMode), { timeout: 2000 })
    .toBeUndefined()
  await expect.poll(() => warns.length).toBe(1)
})

test('portrait drops to frames', async ({ page }) => {
  await openLive(page)
  await page.setViewportSize({ width: 800, height: 1200 })
  await expect
    .poll(() => page.evaluate(() => document.documentElement.dataset.roomMode))
    .toBeUndefined()
  await expect
    .poll(() =>
      page.evaluate(() => getComputedStyle(document.querySelector('[data-live]')!).opacity),
    )
    .toBe('0')
  await expect(page.locator('#room canvas').first()).toBeVisible()
})
