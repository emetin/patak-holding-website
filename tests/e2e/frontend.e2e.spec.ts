import { test, expect } from '@playwright/test'

const routes = [
  '/',
  '/who-we-are',
  '/about-us',
  '/our-companies',
  '/our-projects',
  '/completed-projects',
  '/under-construction-projects',
  '/baran-townhouses',
  '/contactus',
  '/projects/denizli-office-showroom',
  '/projects/miami-warehouse-showroom',
  '/projects/houston-warehouse-showroom',
  '/projects/lavender-dome-hotel',
]

test.describe('Patak Holdings frontend', () => {
  for (const route of routes) {
    test(`serves branded content and metadata at ${route}`, async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (error) => errors.push(error.message))
      const response = await page.goto(route)
      expect(response?.status()).toBe(200)
      await expect(page).toHaveTitle(/Patak Holdings/)
      await expect(page.locator('main h1')).toHaveCount(1)
      await expect(page.locator('main h1')).toBeVisible()
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
      expect(canonical).toBeTruthy()
      expect(new URL(canonical!).pathname).toBe(route)
      await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()
      expect(errors).toEqual([])
    })
  }

  test('project navigation leads to leasing details and working contact links', async ({
    page,
  }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Explore our projects', exact: true }).click()
    await expect(page).toHaveURL(/\/our-projects$/)
    await page.locator('.patak-project-card[href="/baran-townhouses"]').click()
    await expect(page).toHaveURL(/\/baran-townhouses$/)
    await expect(page.getByText('Boutique residences', { exact: true })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Ask about leasing' })).toHaveAttribute(
      'href',
      'tel:+13057512343',
    )
  })

  test('mobile navigation and project content fit the viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/')
    await page.getByRole('button', { name: 'Open navigation' }).click()
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true)
    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Our projects', exact: true })
      .click()
    await expect(page.getByRole('heading', { name: 'Baran Townhouses', exact: true })).toBeVisible()
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true)
  })

  test('hero carousel changes project and stops automatic playback after navigation', async ({
    page,
  }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Next slide', exact: true }).click()
    await expect(page.locator('h1')).toContainText('Built for business.')
    await expect(page.getByRole('button', { name: 'Play slideshow' })).toBeVisible()
    await page.getByRole('button', { name: 'Show slide 1', exact: true }).click()
    await expect(page.locator('h1')).toContainText('Baran Townhouses')
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true)
  })

  test('portfolio filters completed properties, leasing and prototype concepts', async ({
    page,
  }) => {
    await page.goto('/our-projects')
    await expect(page.locator('.patak-project-grid .patak-project-card')).toHaveCount(5)
    await page.getByRole('button', { name: 'Completed', exact: false }).click()
    await expect(page.locator('.patak-project-grid .patak-project-card')).toHaveCount(4)
    await page.getByRole('button', { name: 'Leasing', exact: false }).click()
    await expect(page.locator('.patak-project-grid .patak-project-card')).toHaveCount(1)
    await expect(page.locator('.patak-project-grid')).toContainText('Baran Townhouses')
    await page.getByRole('button', { name: 'Concept', exact: false }).click()
    await expect(page.locator('.patak-project-grid .patak-project-card')).toHaveCount(1)
    await page.locator('.patak-project-grid .patak-project-card').click()
    await expect(page).toHaveURL(/\/projects\/lavender-dome-hotel$/)
    await expect(page.locator('main')).toContainText('concept and prototype development')
  })

  test('project gallery supports navigation, Escape and focus restoration', async ({ page }) => {
    await page.goto('/baran-townhouses')
    const trigger = page.getByRole('button', { name: 'Open Baran Townhouses image 1', exact: true })
    await trigger.click()
    const gallery = page.getByRole('dialog', { name: 'Baran Townhouses gallery', exact: true })
    await expect(gallery).toBeVisible()
    await gallery.getByRole('button', { name: 'Next image' }).click()
    await expect(gallery).toContainText('2 / 3')
    await page.keyboard.press('Escape')
    await expect(gallery).not.toBeVisible()
    await expect(trigger).toBeFocused()
  })

  test('sitemap includes branded routes once and missing pages return 404', async ({ request }) => {
    const sitemap = await request.get('/pages-sitemap.xml')
    expect(sitemap.ok()).toBe(true)
    const xml = await sitemap.text()
    for (const route of routes.filter((route) => route !== '/'))
      expect(xml.match(new RegExp(`<loc>[^<]+${route}</loc>`, 'g'))).toHaveLength(1)
    expect((await request.get('/missing-patak-page')).status()).toBe(404)
    for (const pageNumber of ['0', '-1', '1.5', '999999'])
      expect((await request.get(`/posts/page/${pageNumber}`)).status()).toBe(404)
  })

  test('encoded percent slug returns 404 before the prerender matcher', async ({
    request,
  }) => {
    expect((await request.get('/%25')).status()).toBe(404)
  })
})

