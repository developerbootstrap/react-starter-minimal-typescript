import { expect, test, type Page } from '@playwright/test'

const collectConsoleProblems = (page: Page): string[] => {
  const problems: string[] = []
  page.on('console', message => {
    if (message.type() === 'error' || message.type() === 'warning') {
      problems.push(`${message.type()}: ${message.text()}`)
    }
  })
  page.on('pageerror', error => problems.push(`pageerror: ${error.message}`))
  return problems
}

test('home page shows the starter and has a clean console', async ({ page }) => {
  const problems = collectConsoleProblems(page)
  await page.goto('/')

  await expect(page).toHaveTitle('Minimal React + TypeScript Starter')
  await expect(
    page.getByRole('heading', { level: 1, name: 'Minimal React + TypeScript Starter' })
  ).toBeVisible()
  await expect(page.getByRole('heading', { name: "What's Included" })).toBeVisible()
  expect(problems).toEqual([])
})

test('counter changes state and supports undo and reset', async ({ page }) => {
  await page.goto('/')
  const count = page.getByText('Count:')

  await expect(count).toContainText('Count: 0')
  await page.getByRole('button', { name: 'Increment' }).click()
  await page.getByRole('button', { name: 'Increment' }).click()
  await expect(count).toContainText('Count: 2')

  await page.getByRole('button', { name: 'Undo' }).click()
  await expect(count).toContainText('Count: 1')

  await page.getByRole('button', { name: 'Decrement' }).click()
  await expect(count).toContainText('Count: 0')

  await page.getByRole('button', { name: 'Increment' }).click()
  await page.getByRole('button', { name: 'Reset' }).click()
  await expect(count).toContainText('Count: 0')
})

test('quick start code can be copied', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'clipboard permissions differ by browser')
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')

  await page.getByRole('button', { name: 'Copy to clipboard' }).click()
  await expect(page.getByRole('button', { name: 'Copied!' })).toBeVisible()
  const copied = await page.evaluate(() => navigator.clipboard.readText())
  expect(copied).toContain('npm install')
})

test('navigates between pages with the browser history', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('navigation').getByRole('link', { name: 'About' }).click()
  await expect(page).toHaveURL(/\/about$/)
  await expect(page.getByRole('heading', { level: 1, name: 'About This Starter' })).toBeVisible()

  await page.goBack()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByRole('heading', { name: 'State Example' })).toBeVisible()
})

test('unknown paths show the 404 page and a way home', async ({ page }) => {
  await page.goto('/does-not-exist')
  await expect(page.getByRole('heading', { level: 1, name: 'Page Not Found' })).toBeVisible()

  await page.getByRole('link', { name: 'Go Home' }).click()
  await expect(page).toHaveURL(/\/$/)
})

test('deep links work after a full page load', async ({ page }) => {
  await page.goto('/about')
  await expect(page.getByRole('heading', { level: 1, name: 'About This Starter' })).toBeVisible()
})

test('external links go only to expected sites', async ({ page }) => {
  const allowed =
    /^https:\/\/(developerbootstrap\.com|github\.com\/developerbootstrap\/react-starter-minimal-typescript|react\.dev|www\.typescriptlang\.org|vite\.dev|reactrouter\.com|github\.com\/pmndrs\/zustand|vitest\.dev)/

  for (const path of ['/', '/about', '/missing']) {
    await page.goto(path)
    const hrefs = await page
      .locator('a[href^="http"]')
      .evaluateAll(links => links.map(link => link.getAttribute('href') ?? ''))

    expect(hrefs.length).toBeGreaterThan(0)
    for (const href of hrefs) {
      expect(href).toMatch(allowed)
    }
  }
})
