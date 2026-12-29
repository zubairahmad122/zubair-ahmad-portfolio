import { existsSync } from 'node:fs'
import { chromium } from '@playwright/test'

const CHROME =
  process.env.CHROME_PATH ??
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(existsSync)

const BASE = process.env.BASE_URL ?? 'http://localhost:3000'
const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox'],
})
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await context.newPage()
const failures = []
page.on('pageerror', error => failures.push(`page error: ${error.message}`))

await page.goto(BASE, { waitUntil: 'networkidle' })
await page.waitForTimeout(800)

// Every header anchor should exist and land on its section.
const targets = await page.locator('header nav a').evaluateAll(links =>
  links.map(link => ({ label: link.textContent?.trim(), hash: link.getAttribute('href')?.split('#')[1] })),
)
for (const target of targets) {
  if (!target.hash) continue
  const exists = await page.locator(`#${target.hash}`).count()
  if (!exists) failures.push(`nav target missing: #${target.hash}`)
  await page.locator(`header nav a[href$="#${target.hash}"]`).first().click()
  await page.waitForTimeout(900)
  const inView = await page.evaluate(id => {
    const element = document.getElementById(id)
    if (!element) return false
    const rect = element.getBoundingClientRect()
    return rect.top <= 120 && rect.bottom > 120
  }, target.hash)
  if (!inView) failures.push(`nav did not scroll #${target.hash} into view`)
  console.log('nav', target.label, target.hash, inView)
}

// Skip link should be the first tab stop and reveal on focus.
await page.goto(BASE, { waitUntil: 'networkidle' })
await page.keyboard.press('Tab')
const skip = await page.evaluate(() => ({
  text: document.activeElement?.textContent?.trim(),
  href: document.activeElement?.getAttribute('href'),
}))
if (skip.text !== 'Skip to content' || skip.href !== '#work') {
  failures.push(`skip link not first tab stop: ${JSON.stringify(skip)}`)
}

// Hero CTAs point at the right sections.
const heroLinks = await page.locator('a', { hasText: /VIEW PROJECTS|CONTACT ME/i }).evaluateAll(links =>
  links.map(link => link.getAttribute('href')),
)
for (const href of ['#work', '#contact']) {
  if (!heroLinks.includes(href)) failures.push(`missing hero CTA ${href}`)
}
console.log('hero CTAs', heroLinks)

// Reduced motion: content stays visible and anchors still work.
await page.emulateMedia({ reducedMotion: 'reduce' })
await page.goto(BASE, { waitUntil: 'networkidle' })
await page.waitForTimeout(400)
const reducedVisible = await page.locator('#work h2').isVisible()
if (!reducedVisible) failures.push('reduced motion: work heading hidden')
await page.screenshot({ path: '/tmp/backend-reduced-motion.png' })

await browser.close()
console.log(JSON.stringify({ failures }, null, 2))
if (failures.length) {
  console.error(`FAILED (${failures.length})`)
  process.exit(1)
}
console.log('PASS')
