import { test, expect } from '@playwright/test'
import { randomUUID } from 'node:crypto'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { resetLocalRequestLimits } from '../helpers/requestLimits'
const email = `qa-contact-${randomUUID()}@example.invalid`
let recordId: string | undefined

test.beforeAll(async () => {
  if (process.env.VERCEL_ENV === 'production' || process.env.SMTP_HOST)
    throw new Error('Local test environment without SMTP only.')
  await resetLocalRequestLimits(await getPayload({ config }))
})
test.afterAll(async () => {
  const payload = await getPayload({ config })
  const records = await payload.find({
    collection: 'contact-requests',
    where: { email: { equals: email } },
    overrideAccess: true,
  })
  for (const record of records.docs)
    await payload.delete({ collection: 'contact-requests', id: record.id, overrideAccess: true })
})
test('contact inquiry saves privately and reports its reference', async ({ page, request }) => {
  await page.goto('/contactus')
  const form = page.getByRole('form', { name: 'Contact inquiry form' })
  await form.getByLabel('Full name').fill('Automated QA Contact')
  await form.getByLabel('Email address').fill(email)
  await form
    .getByLabel('Your message')
    .fill('Automated contact workflow verification. No follow-up needed.')
  await form.getByRole('button', { name: 'Send inquiry', exact: true }).click()
  await expect(page.getByRole('status')).toContainText('Your inquiry has been saved.')
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'contact-requests',
    where: { email: { equals: email } },
    overrideAccess: true,
  })
  expect(result.docs).toHaveLength(1)
  recordId = result.docs[0].id
  expect(result.docs[0].topic).toBe('Project information')
  expect((await request.get(`/api/contact-requests/${recordId}`)).status()).toBe(403)
})
test('contact validation rejects malformed input and foreign origins', async ({ request }) => {
  expect((await request.post('/api/contact', { data: { email: 'invalid' } })).status()).toBe(400)
  expect(
    (
      await request.post('/api/contact', {
        headers: { origin: 'https://unrelated.invalid' },
        data: {},
      })
    ).status(),
  ).toBe(403)
})
test('map loads on request and project city overview is clearly labelled', async ({ page }) => {
  await page.route('https://maps.google.com/**', (route) => route.abort())
  await page.goto('/contactus')
  await expect(page.locator('.patak-map-surface iframe')).toHaveCount(0)
  await page.getByRole('button', { name: 'Show interactive map' }).click()
  await expect(page.getByTitle('Map: Miami corporate office')).toHaveAttribute('src', /7110/)
  await page.goto('/baran-townhouses')
  await expect(page.getByText('Miami area overview.', { exact: false })).toBeVisible()
  await expect(page.getByRole('form', { name: 'Leasing inquiry form' })).toBeVisible()
})
test('contact and leasing layouts fit mobile without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const path of ['/contactus', '/baran-townhouses']) {
    await page.goto(path)
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true)
    await expect(
      page.getByRole('button', {
        name: path === '/contactus' ? 'Send inquiry' : 'Send leasing inquiry',
        exact: true,
      }),
    ).toBeVisible()
  }
})
