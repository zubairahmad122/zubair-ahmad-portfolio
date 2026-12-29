import { existsSync } from 'node:fs'
import { chromium } from '@playwright/test'

const CHROME =
  process.env.CHROME_PATH ??
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(existsSync)

const BASE = process.env.BASE_URL ?? 'http://localhost:3000'
const WIDTHS = [1440, 1280, 1024, 768, 430, 390]
const SECTIONS = ['work', 'skills', 'approach', 'experience', 'about', 'contact']

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox'],
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const pageErrors = []
page.on('pageerror', error => pageErrors.push(error.message))

const failures = []
const check = (condition, message) => {
  if (!condition) failures.push(message)
}

for (const width of WIDTHS) {
  await page.setViewportSize({ width, height: 900 })
  await page.goto(BASE, { waitUntil: 'networkidle' })

  const state = await page.evaluate(sectionIds => ({
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    title: document.title,
    h1: document.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim(),
    h1Count: document.querySelectorAll('h1').length,
    brokenImages: [...document.images]
      .filter(image => image.complete && image.naturalWidth === 0)
      .map(image => image.currentSrc || image.src),
    missingAlt: [...document.images].filter(image => !image.getAttribute('alt')).length,
    missingSections: sectionIds.filter(id => !document.getElementById(id)),
    missingLinks: {
      mailto: !document.querySelector('a[href^="mailto:"]'),
      tel: !document.querySelector('a[href^="tel:"]'),
      linkedin: !document.querySelector('a[href*="linkedin.com/in/zubairahmad-dev"]'),
      github: !document.querySelector('a[href*="github.com/zubairahmad122"]'),
      resume: !document.querySelector('a[href="/Zubair-Ahmad-Full-Stack-AI-Engineer-CV.pdf"]'),
    },
  }), SECTIONS)

  await page.screenshot({ path: `/tmp/backend-portfolio-${width}.png`, fullPage: true })

  check(!state.overflow, `${width}px: horizontal overflow`)
  check(state.h1Count === 1, `${width}px: expected exactly one h1, found ${state.h1Count}`)
  check(state.h1?.includes('Interfaces built'), `${width}px: unexpected h1 "${state.h1}"`)
  check(state.brokenImages.length === 0, `${width}px: broken images ${state.brokenImages.join(', ')}`)
  check(state.missingAlt === 0, `${width}px: ${state.missingAlt} image(s) without alt`)
  check(state.missingSections.length === 0, `${width}px: missing sections ${state.missingSections.join(', ')}`)
  for (const [key, missing] of Object.entries(state.missingLinks)) {
    check(!missing, `${width}px: missing ${key} link`)
  }

  console.log(width, JSON.stringify({ height: await page.evaluate(() => document.body.scrollHeight), title: state.title }))
}

const resume = await page.request.get(`${BASE}/Zubair-Ahmad-Full-Stack-AI-Engineer-CV.pdf`)
check(resume.status() === 200, `resume: expected 200, got ${resume.status()}`)
check(resume.headers()['content-type'] === 'application/pdf', `resume: unexpected content-type ${resume.headers()['content-type']}`)

await page.setViewportSize({ width: 1440, height: 900 })
await page.emulateMedia({ reducedMotion: 'reduce' })
await page.goto(BASE, { waitUntil: 'networkidle' })
await page.waitForTimeout(500)
const reduced = await page.evaluate(() => {
  const h1 = document.querySelector('h1')
  const style = h1 ? getComputedStyle(h1) : null
  return {
    visible: Boolean(h1 && h1.getBoundingClientRect().height > 0),
    opacity: style?.opacity,
    transform: style?.transform,
  }
})
check(reduced.visible, 'reduced motion: headline not visible')
check(reduced.opacity === '1' && (reduced.transform === 'none' || reduced.transform === 'matrix(1, 0, 0, 1, 0, 0)'), `reduced motion: headline still transformed (${JSON.stringify(reduced)})`)

check(pageErrors.length === 0, `page errors: ${pageErrors.join(' | ')}`)

await browser.close()

console.log(JSON.stringify({ widths: WIDTHS, resumeStatus: resume.status(), pageErrors, failures }, null, 2))
if (failures.length) {
  console.error(`FAILED (${failures.length})`)
  process.exit(1)
}
console.log('PASS')
