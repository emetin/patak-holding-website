import { test, expect } from '@playwright/test'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { randomUUID } from 'node:crypto'
import { login } from '../helpers/login'
const marker = randomUUID()
const fixtures: Array<{
  id: string
  role: 'admin' | 'editor' | 'leasing'
  email: string
  password: string
}> = []
let contactId: string

test.beforeAll(async () => {
  if (process.env.VERCEL_ENV === 'production') throw new Error('Use a local test environment.')
  const payload = await getPayload({ config })
  for (const role of ['admin', 'editor', 'leasing'] as const) {
    const email = `qa-operations-${role}-${marker}@example.invalid`,
      password = randomUUID()
    const user = await payload.create({
      collection: 'users',
      data: { name: 'CMS QA', role, email, password },
    })
    fixtures.push({ id: user.id, role, email, password })
  }
  const record = await payload.create({
    collection: 'contact-requests',
    data: {
      name: 'CMS QA Contact',
      email: `qa-operations-${marker}@example.invalid`,
      message: 'Temporary admin workflow test',
      topic: 'General inquiry',
      reference: `QA-${marker}`,
      status: 'new',
    },
  })
  contactId = record.id
})
test.afterAll(async () => {
  const payload = await getPayload({ config })
  if (contactId) await payload.delete({ collection: 'contact-requests', id: contactId })
  for (const user of fixtures) await payload.delete({ collection: 'users', id: user.id })
})
for (const role of ['admin', 'editor', 'leasing'] as const)
  test(`${role} sees appropriate dashboard and private request permissions`, async ({ page }) => {
    const user = fixtures.find((user) => user.role === role)!
    await login({ page, user })
    await page.goto('/admin')
    const dashboard = page.getByRole('region', { name: 'Patak management overview' })
    await expect(dashboard).toBeVisible()
    await expect(dashboard.getByRole('heading', { name: 'Hello, CMS QA.' })).toBeVisible()
    if (role === 'leasing')
      await expect(dashboard.getByRole('link', { name: '+ Add project', exact: true })).toHaveCount(
        0,
      )
    else
      await expect(
        dashboard.getByRole('link', { name: '+ Add project', exact: true }),
      ).toBeVisible()
    const response = await page.request.get(`/api/contact-requests/${contactId}`)
    expect(response.status()).toBe(role === 'editor' ? 403 : 200)
    if (role === 'leasing') {
      const result = await page.request.patch(`/api/contact-requests/${contactId}`, {
        data: {
          status: 'contacted',
          assignedTo: user.id,
          followUpAt: '2030-01-01T10:00:00.000Z',
          notes: 'Temporary follow-up note',
        },
      })
      expect(result.ok()).toBe(true)
      const doc = (await result.json()).doc
      expect(doc.status).toBe('contacted')
      expect(doc.assignedTo.id || doc.assignedTo).toBe(user.id)
      expect(
        (await page.request.post('/api/projects', { data: { name: 'Unauthorized' } })).status(),
      ).toBe(403)
    }
    if (role === 'admin') {
      await page.setViewportSize({ width: 1440, height: 1000 })
      await page.screenshot({ path: 'review/admin-dashboard.png', fullPage: true })
    }
  })
test('page content updates public headings and story, then restores', async ({ page }) => {
  await login({ page, user: fixtures.find((user) => user.role === 'admin')! })
  const pages = (await (await page.request.get('/api/pages?depth=0&limit=100')).json()).docs
  for (const slug of ['who-we-are', 'contactus']) {
    const source = pages.find((doc: { slug: string }) => doc.slug === slug)
    const original = {
      websiteContent: source.websiteContent,
      sections: source.sections,
      _status: source._status,
    }
    try {
      const result = await page.request.patch('/api/pages/' + source.id, {
        data: {
          websiteContent: { ...source.websiteContent, heading: 'QA ' + slug + ' ' + marker },
          ...(slug === 'who-we-are'
            ? {
                sections: {
                  ...source.sections,
                  aboutStory: {
                    ...source.sections.aboutStory,
                    detail: 'First test paragraph.\n\nSecond test paragraph.',
                  },
                },
              }
            : {}),
          _status: 'published',
        },
      })
      expect(result.ok()).toBe(true)
      await page.goto('/' + slug)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('QA ' + slug + ' ' + marker)
      if (slug === 'who-we-are')
        await expect(page.getByText('Second test paragraph.', { exact: true })).toBeVisible()
    } finally {
      expect((await page.request.patch('/api/pages/' + source.id, { data: original })).ok()).toBe(
        true,
      )
    }
  }
})
