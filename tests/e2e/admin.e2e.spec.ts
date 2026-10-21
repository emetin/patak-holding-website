import { test, expect, Page } from '@playwright/test'
import { login } from '../helpers/login'
import { seedTestUser, cleanupTestUser, testUser } from '../helpers/seedUser'

test.describe('Admin Panel', () => {
  let page: Page
  let createdPageId: string | undefined

  test.beforeAll(async ({ browser }) => {
    await seedTestUser()

    const context = await browser.newContext()
    page = await context.newPage()

    await login({ page, user: testUser })
  })

  test.afterAll(async () => {
    if (createdPageId) {
      const result = await page.request.delete(`/api/pages/${createdPageId}`)
      expect(result.ok()).toBeTruthy()
    }
    await cleanupTestUser()
  })

  test('can navigate to dashboard', async () => {
    await page.goto('/admin')
    await expect(page).toHaveURL(/\/admin$/)
    const dashboardArtifact = page.locator('span[title="Dashboard"]').first()
    await expect(dashboardArtifact).toBeVisible()
  })

  test('can navigate to list view', async () => {
    await page.goto('/admin/collections/users')
    await expect(page).toHaveURL(/\/admin\/collections\/users$/)
    const listViewArtifact = page.locator('h1', { hasText: 'Team' }).first()
    await expect(listViewArtifact).toBeVisible()
  })

  test('can navigate to edit view', async () => {
    await page.goto('/admin/collections/pages/create')
    const candidate = new URL(page.url()).pathname.split('/').pop()
    if (candidate && /^[a-f0-9]{24}$/.test(candidate)) createdPageId = candidate
    await expect(page).toHaveURL(/\/admin\/collections\/pages\/[a-zA-Z0-9-_]+/)
    const editViewArtifact = page.locator('input[name="title"]')
    await expect(editViewArtifact).toBeVisible()
  })

  test('logged-in website has no admin toolbar and the logo fits inside the header', async () => {
    for (const width of [1440, 375]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/who-we-are')
      await expect(page.locator('.admin-bar')).toHaveCount(0)
      await expect(page.getByText('Dashboard', { exact: true })).toHaveCount(0)
      await expect(page.getByText('Logout', { exact: true })).toHaveCount(0)
      const header = await page.locator('header').boundingBox()
      const logo = await page.getByRole('link', { name: 'Patak Holdings home' }).boundingBox()
      expect(header).toBeTruthy()
      expect(logo).toBeTruthy()
      expect(logo!.y).toBeGreaterThanOrEqual(header!.y)
      expect(logo!.y + logo!.height).toBeLessThanOrEqual(header!.y + header!.height)
    }
  })
})
