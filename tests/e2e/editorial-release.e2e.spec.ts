import { test, expect } from '@playwright/test'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { editorialArticles } from '../../src/content/editorial'
import { randomUUID } from 'node:crypto'
import { resetLocalRequestLimits } from '../helpers/requestLimits'
import { login } from '../helpers/login'

const plain = (value: unknown): string => {
  if (Array.isArray(value)) return value.map(plain).join(' ')
  if (!value || typeof value !== 'object') return ''
  const node = value as { text?: string; root?: unknown; children?: unknown }
  return node.text || plain(node.children || node.root)
}
test('five complete English articles are published with working reading and project links', async ({
  page,
  request,
}) => {
  test.setTimeout(120000)
  for (const article of editorialArticles) {
    const result = await request.get(`/api/posts?where[slug][equals]=${article.slug}&depth=1`)
    const post = (await result.json()).docs[0]
    expect(post._status).toBe('published')
    expect(plain(post.content).split(/\s+/).filter(Boolean).length).toBeGreaterThan(450)
    expect(post.keyPoints).toHaveLength(3)
    expect(post.relatedPosts.length).toBeGreaterThan(0)
    await page.goto(`/posts/${article.slug}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(article.title)
    await expect(page.getByText(/min read/).first()).toBeVisible()
    await expect(
      page.getByRole('navigation', { name: 'Article contents' }).getByRole('link'),
    ).toHaveCount(5)
    await expect(page.getByRole('article').getByRole('heading', { level: 2 })).toHaveCount(5)
    await expect(page.locator('.patak-article-next').getByRole('link')).toHaveAttribute(
      'href',
      article.ctaUrl,
    )
    for (const link of article.sections.flatMap((section) => section.links || []))
      expect((await request.get(link.url.split('#')[0])).status(), link.url).toBe(200)
  }
  await page.goto('/posts/inside-baran-townhouses')
  await page.getByRole('navigation', { name: 'Article contents' }).getByRole('link').nth(1).click()
  await expect(page).toHaveURL(/#article-section-2$/)
  await page.screenshot({
    path: 'review/editorial-article-desktop.png',
    fullPage: true,
    animations: 'disabled',
  })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/posts/leasing-at-baran-what-to-expect')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await page.screenshot({
    path: 'review/editorial-article-mobile.png',
    fullPage: true,
    animations: 'disabled',
  })
  await page.goto('/who-we-are')
  await expect(page.locator('.patak-company-timeline')).toContainText('2013')
})

test('residence filters and viewing preferences reach the linked private inquiry', async ({
  page,
  browser,
}) => {
  test.setTimeout(120000)
  if (process.env.VERCEL_ENV === 'production' || process.env.SMTP_HOST)
    throw new Error('Local QA without SMTP only')
  const payload = await getPayload({ config })
  await resetLocalRequestLimits(payload)
  const marker = `qa-editorial-${randomUUID()}`
  const credentials = { email: `${marker}@example.invalid`, password: randomUUID() }
  const user = await payload.create({
    collection: 'users',
    data: { ...credentials, name: 'Editorial QA', role: 'admin' },
  })
  const visitor = await browser.newContext()
  const site = await visitor.newPage()
  const ids: string[] = []
  try {
    await login({ page, user: credentials })
    const baran = (
      await (
        await page.request.get('/api/projects?where[slug][equals]=baran-townhouses&depth=0')
      ).json()
    ).docs[0]
    for (const availability of ['available', 'reserved']) {
      const response = await page.request.post('/api/units', {
        data: {
          code: `${marker}-${availability}`,
          title: `QA ${availability}`,
          project: baran.id,
          availability,
          bedrooms: 3,
          bathrooms: 2,
          monthlyRent: 918273,
          showPrice: false,
          _status: 'published',
        },
      })
      expect(response.ok()).toBe(true)
      ids.push((await response.json()).doc.id)
    }
    await site.goto('/baran-townhouses')
    await expect(
      site.locator('.patak-residence-directory').getByRole('heading', { name: 'QA reserved' }),
    ).toBeVisible()
    await site.getByRole('button', { name: /Accepting inquiries/ }).click()
    await expect(
      site.locator('.patak-residence-directory').getByRole('heading', { name: 'QA reserved' }),
    ).toHaveCount(0)
    await expect(site.locator('.patak-residence-directory')).not.toContainText('918273')
    const form = site.getByRole('form', { name: 'Leasing inquiry form' })
    await form.getByLabel('Full name').fill('Editorial QA')
    await form.getByLabel('Email address').fill(credentials.email)
    await form.getByLabel('Residence preference').selectOption(ids[0])
    await form.getByLabel('Viewing preference').selectOption('remote')
    await form
      .getByLabel('Preferred viewing time or questions')
      .fill('Weekday afternoons, please discuss options.')
    await form.getByRole('button', { name: /Send leasing inquiry/ }).click()
    await expect(
      site.getByRole('status').filter({ hasText: 'Your request has been saved.' }),
    ).toBeVisible()
    const inquiry = (
      await payload.find({
        collection: 'leasing-requests',
        where: { email: { equals: credentials.email } },
        depth: 0,
      })
    ).docs[0]
    expect(inquiry.unit).toBe(ids[0])
    expect(inquiry.viewingMode).toBe('remote')
    const answer = (
      await payload.find({
        collection: 'form-submissions',
        where: { sourceKey: { equals: `leasing:${inquiry.id}` } },
        depth: 0,
      })
    ).docs[0]
    expect(answer.submissionData).toEqual(
      expect.arrayContaining([expect.objectContaining({ field: 'viewingMode', value: 'remote' })]),
    )
    expect((await visitor.request.get(`/api/leasing-requests/${inquiry.id}`)).status()).toBe(403)
  } finally {
    await payload.delete({
      collection: 'leasing-requests',
      where: { email: { equals: credentials.email } },
    })
    for (const id of ids) expect((await page.request.delete(`/api/units/${id}`)).ok()).toBe(true)
    await payload.delete({ collection: 'users', id: user.id })
    await visitor.close()
  }
})
