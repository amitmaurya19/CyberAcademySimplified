import { expect, test, type Page } from '@playwright/test'
import figures from '../content/figures.json' with { type: 'json' }
import tables from '../content/tables.json' with { type: 'json' }
import topics from '../content/topics.json' with { type: 'json' }
import lectures from '../content/lectures.json' with { type: 'json' }
import video from '../content/videos.json' with { type: 'json' }
import readings from '../content/readings.json' with { type: 'json' }
import modules from '../content/catalog.json' with { type: 'json' }

const external = new WeakMap<Page, string[]>()
const errors = new WeakMap<Page, string[]>()
test.beforeEach(async ({ page }) => {
  external.set(page, [])
  errors.set(page, [])
  page.on('pageerror', (e) => errors.get(page)!.push(e.message))
  await page.route('**/*', (r) => {
    const url = new URL(r.request().url())
    if (url.hostname === 'localhost') return r.continue()
    external.get(page)!.push(url.hostname)
    return r.fulfill({ contentType: 'text/html', body: 'Offline lecture placeholder' })
  })
})
test.afterEach(async ({ page }) => {
  expect(errors.get(page)).toEqual([])
  expect(external.get(page)!.filter((h) => h !== 'www.youtube-nocookie.com')).toEqual([])
})
const jump = async (page: Page, url: string) =>
  page.evaluate((path) => {
    history.pushState({}, '', path)
    dispatchEvent(new PopStateEvent('popstate'))
  }, url)

for (const width of [360, 1440])
  test('All chapters, readings and examples at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 840 })
    await page.goto('/course')
    await expect(page.locator('main .chapterLink')).toHaveCount(42)
    await expect(page.locator('main .lectureLink')).toHaveCount(7)
    await expect(page.locator('main h2 a')).toHaveCount(7)
    for (const [i, m] of modules.modules.entries()) {
      await jump(page, '/module/' + (i + 1))
      await expect(page.locator('main .chapterLink')).toHaveCount(
        topics.filter((t) => t.start >= m.firstDay && t.end <= m.lastDay).length,
      )
      await expect(page.locator('main .lectureLink')).toHaveCount(1)
    }
    let total = 0
    let comparisons = 0
    for (const [i, t] of topics.entries()) {
      await jump(page, '/chapter/' + (i + 1))
      await expect(page.locator('#topic-' + t.start)).toBeVisible()
      await expect(page.locator('main h1')).toHaveText(t.title)
      await expect(page.locator('aside button.leadClip')).toBeVisible()
      await expect(page.locator('aside button.leadClip')).not.toContainText('Background')
      comparisons += await page.locator('table.comparison caption').count()
      const rows = await page.locator('article').evaluateAll((list) =>
        list.map((el) => ({
          id: el.id,
          caption: el.querySelector('figure figcaption')?.textContent,
          illustration: el.querySelectorAll('figure svg.drawing[role=img]').length,
          missingSymbols: Array.from(el.querySelectorAll('[data-symbol]')).filter(
            (symbol) => !symbol.querySelector('svg'),
          ).length,
          terms: el.querySelectorAll('dl dt').length,
          examples: el.querySelectorAll('.example').length,
          second: el.textContent?.includes('A second example'),
          recap: !!el.querySelector('[lang="hi-Latn"]'),
          videos: el.querySelectorAll('.lectureLink').length,
          links: Array.from(el.querySelectorAll('.resource'), (a) => a.getAttribute('href')),
          text: el.textContent?.length ?? 0,
        })),
      )
      expect(rows.length).toBe(t.end - t.start + 1)
      for (const [j, row] of rows.entries()) {
        const n = t.start + j
        expect(row.id).toBe('topic-' + n)
        expect(row.caption).toBe(figures[String(n) as keyof typeof figures].caption)
        expect(row.illustration).toBe(1)
        expect(row.missingSymbols).toBe(0)
        expect(row.terms).toBeGreaterThanOrEqual(3)
        expect(row.examples).toBe(n >= 176 && n <= 178 ? 3 : 1)
        expect(row.second && row.recap).toBeTruthy()
        expect(row.videos).toBe(n in lectures ? 2 : 1)
        expect(row.links).toEqual(
          expect.arrayContaining(readings.filter((r) => r.days.includes(n)).map((r) => r.url)),
        )
        expect(row.text).toBeGreaterThan(1000)
        total++
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      ).toBeTruthy()
    }
    expect(total).toBe(180)
    expect(comparisons).toBe(Object.keys(tables).length)
    expect(external.get(page)).toEqual([])
    await expect(page.locator('iframe,form,input[type=email],input[type=password]')).toHaveCount(0)
    expect(
      await page.evaluate(async () => [
        (await indexedDB.databases()).length,
        localStorage.length,
        sessionStorage.length,
      ]),
    ).toEqual([0, 0, 0])
  })

test('Navigation, glossary search, keyboard shortcuts and old bookmarks', async ({ page }) => {
  await page.goto('/today')
  await expect(page.locator('h1')).toHaveText(topics[0].title)
  await page.locator('.contents a').last().click()
  await expect(page).toHaveURL(/lesson\/003$/)
  await expect(page.locator('#topic-3 h2')).toBeInViewport()
  await page.locator('.next a').last().click()
  await expect(page.locator('h1')).toHaveText(topics[1].title)
  await page.getByText('Previous chapter').click()
  await expect(page.locator('h1')).toHaveText(topics[0].title)
  await page.locator('nav button').nth(4).click()
  await page.locator('nav .chapterList a').first().click()
  await expect(page.locator('#topic-111')).toBeVisible()
  await page.locator('.crumb a').click()
  await expect(page).toHaveURL(/module\/5$/)
  await expect(page.locator('main h1')).toHaveText('Network defence')
  await page.keyboard.press('Control+k')
  const input = page.getByRole('searchbox')
  await input.fill('zzz-zz-missing')
  await expect(page.getByText('Try a shorter term', { exact: false })).toBeVisible()
  await input.fill('spinning magnetic platters')
  await expect(page.locator('.findResult a').first()).toHaveAttribute('href', '/lesson/001')
  await input.fill('D180')
  await page.locator('.findResult a').first().click()
  await expect(page.locator('#topic-180 h2')).toBeInViewport()
  await page.locator('.next a').last().click()
  await expect(page).toHaveURL(/course$/)
  await page.goto('/lesson/010/2')
  await expect(page.locator('#topic-10 h2')).toBeInViewport()
  await page.getByRole('button', { name: 'Search', exact: true }).click()
  await input.fill('DNS')
  await expect(page.locator('.findResult a').first()).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('dialog')).toHaveCount(0)
  await page.locator('.logo').click()
  await expect(page.locator('h1')).toHaveText(topics[0].title)
  await page.locator('#topic-1 summary').first().click()
  await expect(page.locator('#topic-1 [lang=hi-Latn]')).toBeVisible()
})

test('Small screen outline, theme, lecture disclosure and external player opt-in', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 682 })
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch theme' }).click()
  await expect(page.locator('.tutorial')).toHaveAttribute('data-mode', 'dark')
  await expect(page.locator('.clip:visible')).toHaveCount(1)
  await page.locator('.moreClips').click()
  await expect(page.locator('.clip').nth(1)).toBeVisible()
  expect(external.get(page)).toEqual([])
  await page.locator('.clip').first().click()
  await expect(page.locator('iframe')).toHaveAttribute('src', new RegExp(lectures[1].id))
  await expect(page.locator('.player a')).toHaveAttribute('href', lectures[1].url + '&t=0')
  await expect.poll(() => external.get(page)?.length).toBeGreaterThan(0)
  await page.getByRole('button', { name: 'Close', exact: true }).click()
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.locator('#topic-1 .lectureLink').last().click()
  await expect(page.locator('.player a')).toHaveAttribute('href', video[0].url + '&t=0')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Chapters', exact: true }).click()
  await page.locator('dialog .module').last().click()
  await page.locator('dialog .chapterList a').last().click()
  await expect(page.locator('#topic-180')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy()
})

test('Examples respond without saving answers', async ({ page }) => {
  await page.goto('/lesson/010')
  await page.locator('#topic-10 .bits button').first().click()
  await expect(page.locator('#topic-10 .aid')).toContainText('00001101 = 13')
  await page.locator('#topic-11 input[type=range]').press('ArrowLeft')
  await expect(page.locator('#topic-11 .aid')).toContainText('Usable .129 to .254')
  for (const day of [13, 46, 111, 124]) {
    await jump(page, '/lesson/' + day)
    const aid = page.locator('#topic-' + day + ' .aid')
    await aid.locator('select').first().selectOption({ index: 1 })
    await aid.locator('button[aria-pressed]').first().click()
    await expect(aid.locator('button[aria-pressed]').first()).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  }
  await page.reload()
  await expect(page.locator('#topic-124 .aid button').first()).toHaveAttribute(
    'aria-pressed',
    'false',
  )
  expect(
    await page.evaluate(async () => [localStorage.length, (await indexedDB.databases()).length]),
  ).toEqual([0, 0])
})

test('A new chapter opens offline after the static files have loaded', async ({
  page,
  context,
}) => {
  await page.goto('/')
  await expect(page.locator('#topic-1')).toBeVisible()
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
  })
  await page.waitForFunction(() => !!navigator.serviceWorker.controller)
  await context.setOffline(true)
  await page.goto('/lesson/180', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('#topic-180 h2')).toBeInViewport()
  await expect(page.locator('#topic-180')).toContainText('fictional role')
  await page.locator('#topic-180 .enlarge').click()
  await expect(page.locator('dialog svg.drawing')).toBeVisible()
  await page.keyboard.press('Escape')
  await page.locator('#topic-180 .lectureLink').first().click()
  await expect(page.locator('dialog')).toContainText('Videos need an internet connection')
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await jump(page, '/chapter/4')
  await expect(page.locator('#topic-11 .bits')).toBeVisible()
  await context.setOffline(false)
  expect(external.get(page)).toEqual([])
})

test('An illustration can be enlarged, read and closed on desktop and phone', async ({ page }) => {
  for (const width of [1440, 360]) {
    await page.setViewportSize({ width, height: 800 })
    await page.emulateMedia({ colorScheme: width === 360 ? 'dark' : 'light' })
    await page.goto('/lesson/008')
    const button = page.locator('#topic-8 .enlarge')
    await button.focus()
    await page.keyboard.press('Enter')
    const dialog = page.getByRole('dialog', { name: 'OSI model' })
    await expect(dialog).toBeVisible()
    await expect(dialog.locator('figcaption')).toHaveText(figures[8].caption)
    const area = dialog.locator('.pictureScroll')
    if (width === 1440) await dialog.getByRole('button', { name: 'Zoom in' }).click()
    expect(await area.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
    await dialog.getByRole('button', { name: 'Fit diagram' }).click()
    expect(await area.evaluate((el) => el.scrollWidth === el.clientWidth)).toBe(true)
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
    await expect(button).toBeFocused()
  }
  expect(external.get(page)).toEqual([])
})

test('Every video opens the intended source and the selected time range', async ({ page }) => {
  await page.goto('/')
  for (const [i, t] of topics.entries()) {
    await jump(page, '/chapter/' + (i + 1))
    await expect(page.locator('#topic-' + t.start)).toBeVisible()
    const selected = await page.evaluate(async () => {
      const result = []
      const frame = () => new Promise((resolve) => requestAnimationFrame(resolve))
      for (const link of document.querySelectorAll<HTMLButtonElement>('article .lectureLink')) {
        link.click()
        await frame()
        const player = document.querySelector('dialog .player')
        if (!player) throw Error('Missing player for ' + link.textContent)
        result.push({
          source: player.querySelector('iframe')?.src,
          link: player.querySelector('a')?.href,
        })
        document.querySelector<HTMLButtonElement>('dialog button[aria-label="Close"]')!.click()
        await frame()
      }
      return result
    })
    const extra: Record<string, { id: string; start?: number; end?: number }> = lectures
    const expected = video
      .slice(t.start - 1, t.end)
      .flatMap((v, j) => [extra[t.start + j], v].filter(Boolean))
      .map((v) => ({
        source:
          'https://www.youtube-nocookie.com/embed/' +
          v.id +
          '?cc_load_policy=1&controls=1&start=' +
          (v.start ?? 0) +
          (v.end ? '&end=' + v.end : ''),
        link: 'https://www.youtube.com/watch?v=' + v.id + '&t=' + (v.start ?? 0),
      }))
    expect(selected).toEqual(expected)
  }
})

test.describe('Recovering from an interrupted chapter load', () => {
  test.use({ serviceWorkers: 'block' })
  test('Reload button restores the requested notes', async ({ page }) => {
    const chunks = /\/(?:assets|content\/notes)\/M01(?:-[^/]+\.js|\.json)(?:\?.*)?$/
    await page.route(chunks, (r) => r.abort())
    await page.goto('/lesson/002')
    await expect(page.getByText('Unable to open the chapter.', { exact: false })).toBeVisible()
    await page.unroute(chunks)
    await page.getByRole('button', { name: 'Reload notes' }).click()
    await expect(page.locator('#topic-2 h2')).toBeInViewport()
  })
})
