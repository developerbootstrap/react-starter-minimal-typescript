import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const pages = [
  { name: 'home', path: '/' },
  { name: 'about', path: '/about' },
  { name: 'not found', path: '/missing-page' }
]

for (const colorScheme of ['light', 'dark'] as const) {
  for (const { name, path } of pages) {
    test(`${name} page has no accessibility violations (${colorScheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme })
      await page.goto(path)
      await page.getByRole('main').waitFor()

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze()

      const problems = results.violations.flatMap(violation =>
        violation.nodes.map(
          node => `${violation.id}: ${node.target.join(' ')} - ${node.any[0]?.message ?? node.html}`
        )
      )
      expect(problems).toEqual([])
    })
  }
}

for (const { name, path } of pages) {
  test(`${name} page does not scroll sideways`, async ({ page }) => {
    await page.goto(path)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

test('keyboard users can operate the counter', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard navigation is checked on desktop')
  await page.goto('/')

  const increment = page.getByRole('button', { name: 'Increment' })
  await increment.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('Count:')).toContainText('Count: 1')
  await expect(increment).toBeFocused()
})
