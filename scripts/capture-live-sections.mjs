import { chromium } from '/home/zubiidev/Desktop/animated/my-portfolio/node_modules/@playwright/test/index.mjs'

const sites = [
  ['e-sargodha', 'https://freelance-marketplace-eta.vercel.app/'],
  ['zubzen-store', 'https://ecommerce-fronted-psi.vercel.app/'],
  ['tdog', 'https://tdog-nine.vercel.app/'],
]

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox'] })
for (const [name, url] of sites) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
  await page.evaluate(() => document.fonts?.ready)
  await page.waitForTimeout(1000)
  console.log(`--- ${name} ---`)
  console.log(await page.locator('h1,h2,h3').allTextContents())
  console.log(await page.locator('a').evaluateAll(as => as.map(a => ({ text: (a.textContent || '').trim(), href: a.href })).filter(x => x.text || x.href).slice(0, 50)))
  await page.screenshot({ path: `/tmp/${name}-full.png`, fullPage: true })
  await page.close()
}
await browser.close()
