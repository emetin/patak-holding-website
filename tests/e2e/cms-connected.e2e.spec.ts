import { test, expect, type BrowserContext, type Page } from '@playwright/test'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { randomUUID } from 'node:crypto'
import { login } from '../helpers/login'
import { resetLocalRequestLimits } from '../helpers/requestLimits'
const marker = `qa-connected-${randomUUID()}`
const rich = (text: string) => ({
  root: {
    type: 'root',
    version: 1,
    direction: 'ltr',
    format: '',
    indent: 0,
    children: [
      {
        type: 'paragraph',
        version: 1,
        direction: 'ltr',
        format: '',
        indent: 0,
        children: [
          { type: 'text', version: 1, text, detail: 0, format: 0, mode: 'normal', style: '' },
        ],
      },
    ],
  },
})
let adminId: string, context: BrowserContext, page: Page
const originals: Array<{ collection: string; id: string; data: Record<string, unknown> }> = []
const ids: Array<{ collection: 'posts' | 'payload-jobs'; id: string }> = []
const email = `${marker}@example.invalid`
test.beforeAll(async ({ browser }) => {
  if (process.env.SMTP_HOST || process.env.VERCEL_ENV === 'production')
    throw new Error('Use local testing without SMTP.')
  const payload = await getPayload({ config })
  await resetLocalRequestLimits(payload)
  const credentials = { email, password: randomUUID() }
  adminId = (
    await payload.create({
      collection: 'users',
      data: { ...credentials, role: 'admin', name: 'Connected CMS QA' },
    })
  ).id
  context = await browser.newContext()
  page = await context.newPage()
  await login({ page, user: credentials })
})
test.afterAll(async () => {
  for (const original of originals.reverse())
    await context.request.patch(`/api/${original.collection}/${original.id}`, {
      data: original.data,
    })
  const payload = await getPayload({ config })
  await payload.delete({ collection: 'contact-requests', where: { email: { equals: email } } })
  await payload.delete({ collection: 'leasing-requests', where: { email: { equals: email } } })
  for (const fixture of ids.reverse())
    await payload
      .delete({
        collection: fixture.collection,
        id: fixture.id,
        context: { disableRevalidate: true },
      })
      .catch(() => {})
  if (adminId) await payload.delete({ collection: 'users', id: adminId })
  await context?.close()
})
test('native forms are listed, editable text reaches the site and both answers appear in Form Submissions', async () => {
  const forms = (await (await context.request.get('/api/forms?limit=100')).json()).docs
  for (const kind of ['contact', 'leasing']) {
    const form = forms.find((form: { integration: string }) => form.integration === kind)
    expect(form).toBeTruthy()
    originals.push({
      collection: 'forms',
      id: form.id,
      data: { submitButtonLabel: form.submitButtonLabel, websiteContent: form.websiteContent },
    })
    const updated = await context.request.patch(`/api/forms/${form.id}`, {
      data: {
        submitButtonLabel: `Submit ${kind} QA`,
        websiteContent: { ...form.websiteContent, introduction: `${marker} ${kind} introduction` },
      },
    })
    expect(updated.ok()).toBe(true)
    await page.goto(`/admin/collections/forms/${form.id}`)
    await expect(
      page.getByText('This form is connected to the website.', { exact: true }),
    ).toBeVisible()
    if (kind === 'contact')
      await page.screenshot({ path: 'review/connected-form-admin.png', fullPage: true })
    await page.goto(kind === 'contact' ? '/contactus' : '/baran-townhouses')
    const fieldset = page.getByRole('form', {
      name: kind === 'contact' ? 'Contact inquiry form' : 'Leasing inquiry form',
    })
    await expect(fieldset).toContainText(`${marker} ${kind} introduction`)
    await fieldset.getByLabel('Full name').fill('Connected CMS QA')
    await fieldset.getByLabel('Email address').fill(email)
    await fieldset
      .getByLabel('Your message')
      .fill('Temporary CMS connection verification, no follow-up needed.')
    await fieldset.getByRole('button', { name: `Submit ${kind} QA`, exact: true }).click()
    await expect(page.getByRole('status')).toContainText(
      kind === 'contact' ? 'Your inquiry has been saved.' : 'Your request has been saved.',
    )
    const collection = kind === 'contact' ? 'contact-requests' : 'leasing-requests'
    const result = (
      await (
        await context.request.get(
          `/api/${collection}?where[email][equals]=${encodeURIComponent(email)}`,
        )
      ).json()
    ).docs
    expect(result).toHaveLength(1)
    const mirrors = (
      await (
        await context.request.get(
          `/api/form-submissions?where[sourceKey][equals]=${kind}:${result[0].id}`,
        )
      ).json()
    ).docs
    expect(mirrors).toHaveLength(1)
    expect(mirrors[0].form.id || mirrors[0].form).toBe(form.id)
    const forged = await context.request.post('/api/form-submissions', {
      data: { form: form.id, submissionData: [{ field: 'name', value: 'Forged' }] },
    })
    expect(forged.ok()).toBe(false)
  }
})
test('designed page edits and additional sections reach the actual page', async () => {
  const source = (
    await (await context.request.get('/api/pages?where[slug][equals]=contactus&depth=0')).json()
  ).docs[0]
  originals.push({
    collection: 'pages',
    id: source.id,
    data: {
      websiteContent: {
        heading: null,
        introduction: null,
        heroImage: null,
        storyTitle: null,
        storyLead: null,
        storyBody: null,
        ...source.websiteContent,
      },
      additionalSections: source.additionalSections || [],
      _status: source._status,
    },
  })
  const response = await context.request.patch(`/api/pages/${source.id}`, {
    data: {
      presentation: 'patak',
      websiteContent: {
        ...source.websiteContent,
        heading: `Contact ${marker}`,
        introduction: 'A temporary introduction from the Pages editor.',
      },
      additionalSections: [
        {
          blockType: 'content',
          columns: [{ size: 'full', richText: rich(`Additional section ${marker}`) }],
        },
      ],
      _status: 'published',
    },
  })
  expect(response.ok()).toBe(true)
  await page.goto(`/admin/collections/pages/${source.id}`)
  await page.getByRole('button', { name: 'Page content', exact: true }).click()
  await expect(
    page.getByText('This screen controls the content of the website page.', { exact: true }),
  ).toBeVisible()
  await expect(page.getByRole('button', { name: 'Hero', exact: true })).toHaveCount(0)
  await page.goto('/contactus')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(`Contact ${marker}`)
  await expect(page.getByText(`Additional section ${marker}`, { exact: true })).toBeVisible()
})
test('scheduled post stays draft before due time and publishes through the protected runner', async () => {
  const created = await context.request.post('/api/posts', {
    data: { title: marker, slug: marker, content: rich('Scheduled QA article'), _status: 'draft' },
  })
  expect(created.ok()).toBe(true)
  const post = (await created.json()).doc
  ids.push({ collection: 'posts', id: post.id })
  const payload = await getPayload({ config })
  const job = await payload.jobs.queue({
    task: 'schedulePublish',
    input: {
      type: 'publish',
      doc: { relationTo: 'posts', value: post.id },
      user: { relationTo: 'users', value: adminId },
    },
    waitUntil: new Date(Date.now() + 3600000),
  })
  ids.push({ collection: 'payload-jobs', id: job.id })
  expect((await context.request.get('/api/payload-jobs/run?allQueues=true')).ok()).toBe(true)
  expect((await (await context.request.get(`/api/posts/${post.id}`)).json())._status).toBe('draft')
  await page.goto(`/admin/collections/posts/${post.id}`)
  await page.locator('#action-save').locator('..').locator('.popup-button').click()
  await expect(page.locator('#schedule-publish')).toBeVisible()
  await page.locator('#schedule-publish').click()
  await expect(
    page.getByRole('dialog').getByRole('heading', { name: /Schedule publish for/ }),
  ).toBeVisible()
  await payload.update({
    collection: 'payload-jobs',
    id: job.id,
    data: { waitUntil: new Date(Date.now() - 1000).toISOString() },
  })
  expect((await context.request.get('/api/payload-jobs/run?allQueues=true')).ok()).toBe(true)
  await expect
    .poll(async () => (await (await context.request.get(`/api/posts/${post.id}`)).json())._status)
    .toBe('published')
  const visitor = await page.context().browser()!.newContext()
  expect((await visitor.request.get(`/posts/${marker}`)).status()).toBe(200)
  expect((await visitor.request.get('/api/payload-jobs/run')).status()).toBe(401)
  await visitor.close()
})

test('local automatic runner publishes a due post without a manual run request', async () => {
  test.setTimeout(95000)
  const created = await context.request.post('/api/posts', {
    data: {
      title: `Auto ${marker}`,
      slug: `auto-${marker}`,
      content: rich('Automatic runner verification'),
      _status: 'draft',
    },
  })
  expect(created.ok()).toBe(true)
  const post = (await created.json()).doc
  ids.push({ collection: 'posts', id: post.id })
  const payload = await getPayload({ config })
  const job = await payload.jobs.queue({
    task: 'schedulePublish',
    input: {
      type: 'publish',
      doc: { relationTo: 'posts', value: post.id },
      user: { relationTo: 'users', value: adminId },
    },
    waitUntil: new Date(Date.now() + 1000),
  })
  ids.push({ collection: 'payload-jobs', id: job.id })
  await expect
    .poll(async () => (await (await context.request.get(`/api/posts/${post.id}`)).json())._status, {
      timeout: 80000,
      intervals: [2000, 4000],
    })
    .toBe('published')
})
