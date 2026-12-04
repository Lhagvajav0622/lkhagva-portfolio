// Test-branch helper: takes sharp (2x) 16:9 screenshots of the live project
// sites so the portfolio images can be replaced with higher quality ones.
import { chromium } from 'playwright'
import fs from 'node:fs'

const OUT = 'scripts/shots'
fs.mkdirSync(OUT, { recursive: true })

const SITES = [
  { key: 'sparta', url: 'https://sparta-fitness.vercel.app/', steps: 7 },
  { key: 'kino', url: 'https://movie-nu-brown.vercel.app/', steps: 3, click: 'Багц' },
  { key: 'dugtui', url: 'https://dugtui.app/', steps: 3 },
]

const browser = await chromium.launch()
for (const site of SITES) {
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2, locale: 'mn-MN' })
  const page = await ctx.newPage()
  try {
    await page.goto(site.url, { waitUntil: 'networkidle', timeout: 60000 })
  } catch (e) { console.log(site.key, 'goto:', String(e).slice(0, 120)) }
  await page.waitForTimeout(2500)
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  console.log(site.key, 'height', total, 'title', await page.title())
  for (let i = 0; i < site.steps; i++) {
    const y = Math.round(i * 900 * 0.92)
    if (y > total - 300 && i > 0) break
    await page.evaluate(yy => window.scrollTo({ top: yy, behavior: 'instant' }), y)
    await page.waitForTimeout(1200)
    await page.screenshot({ path: `${OUT}/${site.key}-${i}.jpg`, type: 'jpeg', quality: 90 })
  }
  if (site.click) {
    try {
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.getByText(site.click, { exact: true }).first().click({ timeout: 8000 })
      await page.waitForTimeout(3000)
      console.log(site.key, 'after click url', page.url())
      await page.screenshot({ path: `${OUT}/${site.key}-click.jpg`, type: 'jpeg', quality: 90 })
    } catch (e) { console.log(site.key, 'click:', String(e).slice(0, 160)) }
  }
  await ctx.close()
}
await browser.close()
