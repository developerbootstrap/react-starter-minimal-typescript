import { test } from '@playwright/test'

const pages = [
  { name: 'home', path: '/' },
  { name: 'about', path: '/about' },
  { name: 'not-found', path: '/missing-page' }
]

for (const colorScheme of ['light', 'dark'] as const) {
  for (const { name, path } of pages) {
    test(`screenshot of ${name} page (${colorScheme})`, async ({ page }, testInfo) => {
      await page.emulateMedia({ colorScheme })
      await page.goto(path)
      await page.getByRole('main').waitFor()
      await page.screenshot({
        path: `test-results/screenshots/${testInfo.project.name}-${colorScheme}-${name}.png`,
        fullPage: true
      })
    })
  }
}
