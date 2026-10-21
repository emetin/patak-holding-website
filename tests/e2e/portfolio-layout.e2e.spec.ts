import { test, expect } from '@playwright/test'

test('portfolio filters stay understated and project rows fill at changing counts', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1100 })
  await page.goto('/our-projects')
  const grid = page.locator('.patak-project-grid')
  const cards = grid.locator('.patak-project-card')
  const filters = page.getByLabel('Filter projects')
  await expect(filters.getByRole('button', { name: /Concept/ })).toBeVisible()
  await expect(filters).not.toContainText('prototype')
  await expect(filters.getByRole('button', { name: /All projects/ })).toHaveCSS(
    'background-color',
    'rgba(0, 0, 0, 0)',
  )
  await page.getByRole('button', { name: /Completed/ }).click()
  await expect(cards).toHaveCount(4)
  await page.getByRole('button', { name: /All projects/ }).click()
  await expect(cards).toHaveCount(5)
  await grid.scrollIntoViewIfNeeded()
  await page.screenshot({ path: 'review/portfolio-refined-desktop.png', fullPage: true })

  // Exercise CSS packing without changing or publishing any business records.
  const source = await cards.first().evaluate((card) => card.outerHTML)
  for (const width of [1440, 820, 390]) {
    await page.setViewportSize({ width, height: 1100 })
    for (const count of [1, 2, 4, 5, 6, 7, 8]) {
      await grid.evaluate(
        (element, { count, source }) => {
          element.innerHTML = source.repeat(count)
          element.setAttribute('data-tail', String(count % 3))
          element.setAttribute('data-single', String(count === 1))
        },
        { count, source },
      )
      const geometry = await grid.evaluate((element) => {
        const bounds = element.getBoundingClientRect()
        const rows: Record<string, { left: number; right: number }> = {}
        for (const card of element.children) {
          const box = card.getBoundingClientRect()
          const key = String(Math.round(box.top))
          rows[key] = {
            left: Math.min(rows[key]?.left ?? Infinity, box.left),
            right: Math.max(rows[key]?.right ?? 0, box.right),
          }
        }
        return { left: bounds.left, right: bounds.right, rows: Object.values(rows) }
      })
      for (const row of geometry.rows) {
        expect(
          Math.abs(row.left - geometry.left),
          `${width}px / ${count} projects: left edge`,
        ).toBeLessThan(2)
        expect(
          Math.abs(row.right - geometry.right),
          `${width}px / ${count} projects: right edge`,
        ).toBeLessThan(2)
      }
    }
  }
  await page.reload()
  await page.screenshot({ path: 'review/portfolio-refined-mobile.png', fullPage: true })
})
