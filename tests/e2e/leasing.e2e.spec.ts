import { test, expect } from '@playwright/test'
import { randomUUID } from 'node:crypto'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { resetLocalRequestLimits } from '../helpers/requestLimits'
const marker = randomUUID()
const email = `qa-leasing-${marker}@example.invalid`
test.beforeAll(async () => {
  if (process.env.VERCEL_ENV === 'production' || process.env.SMTP_HOST)
    throw new Error('Run form tests on a local test database without SMTP credentials.')
  await resetLocalRequestLimits(await getPayload({ config }))
})
test.afterAll(async () => {
  const payload = await getPayload({ config })
  await payload.delete({ collection: 'leasing-requests', where: { email: { equals: email } } })
})
test('leasing form saves one private request and retry returns the same reference', async ({
  page,
  request,
}) => {
  await page.goto('/baran-townhouses')
  const form = page.getByRole('form', { name: 'Leasing inquiry form' })
  await form.getByLabel('Full name').fill('Automated QA Visitor')
  await form.getByLabel('Email address').fill(email)
  await form.getByLabel('Your message').fill('Automated form verification. No viewing needed.')
  const sent = page.waitForRequest(
    (req) => req.url().endsWith('/api/leasing') && req.method() === 'POST',
  )
  await form.getByRole('button', { name: 'Send leasing inquiry' }).click()
  const submission = await sent
  await expect(page.getByRole('status')).toContainText('Your request has been saved.')
  const reference = await page.getByRole('status').locator('strong').innerText()
  expect(reference).toMatch(/^PH-[A-F0-9]{12}$/)
  const retry = await request.post('/api/leasing', { data: submission.postDataJSON() })
  expect(retry.status()).toBe(200)
  expect((await retry.json()).reference).toBe(reference)
  const changed = await request.post('/api/leasing', {
    data: { ...submission.postDataJSON(), name: 'Changed name' },
  })
  expect(changed.status()).toBe(409)
  const payload = await getPayload({ config })
  const rows = await payload.find({
    collection: 'leasing-requests',
    where: { email: { equals: email } },
  })
  expect(rows.docs).toHaveLength(1)
  expect(rows.docs[0].status).toBe('new')
  expect((await request.get('/api/leasing-requests')).status()).toBe(403)
  expect((await request.get('/api/maintenance')).status()).toBe(403)
  expect((await request.post('/next/seed')).status()).toBe(410)
})
test('journal uses published project stories', async ({ page }) => {
  await page.goto('/posts')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('News & projects.')
  await page.locator('.patak-journal-card[href="/posts/lavender-dome-hotel-concept"]').click()
  await expect(page.locator('main')).toContainText('concept and prototype development')
  await expect(page.getByRole('link', { name: 'Explore Lavender Dome Hotel' })).toHaveAttribute(
    'href',
    '/projects/lavender-dome-hotel',
  )
})
