import { test, expect, type BrowserContext, type Page, type APIResponse } from '@playwright/test'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { randomUUID } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { login } from '../helpers/login'
import { resetLocalRequestLimits } from '../helpers/requestLimits'
const marker = `qa-cms-${randomUUID()}`
const rich = (text: string, heading = false) => ({
  root: {
    type: 'root',
    version: 1,
    direction: 'ltr',
    format: '',
    indent: 0,
    children: [
      {
        type: heading ? 'heading' : 'paragraph',
        ...(heading ? { tag: 'h1' } : {}),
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
const ids: Array<{ collection: string; id: string }> = []
const globals: Array<{ slug: string; data: Record<string, unknown> }> = []
let context: BrowserContext, page: Page, visitor: BrowserContext, publicPage: Page
let adminId: string, mediaId: string
async function json(response: APIResponse) {
  const body = await response.json()
  expect(response.ok(), JSON.stringify(body)).toBeTruthy()
  return body
}
async function create(collection: string, data: Record<string, unknown>) {
  const body = await json(await context.request.post(`/api/${collection}`, { data }))
  const doc = body.doc || body
  ids.push({ collection, id: doc.id })
  return doc
}
async function update(collection: string, id: string, data: Record<string, unknown>) {
  return (await json(await context.request.patch(`/api/${collection}/${id}`, { data }))).doc
}
async function editInPanel(
  collection: string,
  id: string,
  field: string,
  value: string,
  drafts = false,
) {
  await page.goto(`/admin/collections/${collection}/${id}`)
  await page.locator(`[name="${field}"]`).fill(value)
  await page.getByRole('button', { name: drafts ? /^Publish(?: changes)?$/i : /^Save$/i }).click()
  await expect
    .poll(async () => (await json(await context.request.get(`/api/${collection}/${id}`)))[field])
    .toBe(value)
}
test.describe('Temporary CMS publishing acceptance', () => {
  test.setTimeout(180000)
  test.beforeAll(async ({ browser }) => {
    if (process.env.SMTP_HOST || process.env.VERCEL_ENV === 'production')
      throw new Error('Use local test database without SMTP.')
    const payload = await getPayload({ config })
    await resetLocalRequestLimits(payload)
    const credentials = { email: `${marker}@example.invalid`, password: randomUUID() }
    adminId = (
      await payload.create({
        collection: 'users',
        data: { ...credentials, name: 'Temporary CMS QA', role: 'admin' },
      })
    ).id
    context = await browser.newContext()
    page = await context.newPage()
    page.setDefaultTimeout(15000)
    await login({ page, user: credentials })
    visitor = await browser.newContext()
    publicPage = await visitor.newPage()
    const bytes = await readFile('public/projects/patak-logo.webp')
    const body = await json(
      await context.request.post('/api/media', {
        multipart: {
          file: { name: `${marker}.webp`, mimeType: 'image/webp', buffer: bytes },
          _payload: JSON.stringify({ alt: `${marker} media`, kind: 'brand' }),
        },
      }),
    )
    mediaId = body.doc.id
    ids.push({ collection: 'media', id: mediaId })
  })
  test.afterAll(async () => {
    const payload = await getPayload({ config })
    for (const original of globals.reverse())
      await json(
        await context.request.post(`/api/globals/${original.slug}`, { data: original.data }),
      )
    // Remove dependants before media. Only IDs created by this run are removed.
    const order = [
      'form-submissions',
      'leasing-requests',
      'pages',
      'posts',
      'units',
      'redirects',
      'forms',
      'categories',
      'projects',
      'media',
      'users',
    ]
    for (const collection of order)
      for (const row of ids.filter((row) => row.collection === collection)) {
        const response = await context.request.delete(`/api/${collection}/${row.id}`)
        expect(
          response.ok(),
          `Cleanup ${collection} ${row.id}: ${await response.text()}`,
        ).toBeTruthy()
      }
    if (adminId) {
      await payload.delete({
        collection: 'payload-preferences',
        where: { 'user.value': { equals: adminId } },
      })
      await payload.delete({
        collection: 'payload-locked-documents',
        where: { 'user.value': { equals: adminId } },
      })
      await payload.delete({ collection: 'users', id: adminId })
    }
    for (const collection of ['pages', 'posts', 'projects'] as const)
      expect(
        (
          await payload.find({
            collection,
            where: { slug: { contains: marker } },
            overrideAccess: true,
          })
        ).docs,
      ).toHaveLength(0)
    for (const url of [`/${marker}`, `/posts/${marker}`, `/projects/${marker}`])
      expect((await visitor.request.get(url)).status()).toBe(404)
    for (const route of ['/pages-sitemap.xml', '/posts-sitemap.xml'])
      await expect
        .poll(async () => (await (await visitor.request.get(route)).text()).includes(marker))
        .toBe(false)
    await context?.close()
    await visitor?.close()
  })
  test('panel: create, save and publish a real page', async () => {
    await page.goto('/admin/collections/pages/create')
    await expect(page).toHaveURL(/\/admin\/collections\/pages\/[a-f0-9]{24}$/)
    const id = new URL(page.url()).pathname.split('/').pop()!
    ids.push({ collection: 'pages', id })
    await page.locator('input[name="title"]').fill(`${marker} Panel page`)
    await expect
      .poll(
        async () => (await json(await context.request.get(`/api/pages/${id}?draft=true`))).title,
      )
      .toBe(`${marker} Panel page`)
    await expect(page).toHaveURL(/\/admin\/collections\/pages\/[a-f0-9]{24}$/)
    // Configure every layout block through the same authenticated API used by the panel.
    await update('pages', id, {
      title: `${marker} Panel page`,
      slug: `${marker}-panel`,
      presentation: 'blocks',
      hero: { type: 'lowImpact', richText: rich('Panel publishing check', true) },
      layout: [
        {
          blockType: 'content',
          columns: [{ size: 'full', richText: rich('Panel body saved and rendered.') }],
        },
      ],
      meta: {
        title: 'Temporary panel publication | Patak Holdings',
        description: 'Temporary acceptance test.',
      },
    })
    await page.reload()
    await page.getByRole('button', { name: /^Publish(?: changes)?$/i }).click()
    await expect
      .poll(async () => (await json(await context.request.get(`/api/pages/${id}`)))._status)
      .toBe('published')
    await publicPage.goto(`/${marker}-panel`)
    await expect(publicPage.locator('main,article')).toContainText('Panel body saved and rendered.')
    await page.getByRole('main').getByRole('button', { name: 'Content', exact: true }).click()
    await page.getByRole('button', { name: 'Show All', exact: true }).first().click()
    await expect(page.getByRole('button', { name: 'Show All', exact: true })).toHaveCount(2)
    await page.getByRole('button', { name: 'Show All', exact: true }).last().click()
    const editor = page.locator('[contenteditable="true"]:visible')
    await expect(editor).toHaveCount(1)
    await editor.fill('Body edited directly in the panel.')
    await page.getByRole('button', { name: /^Publish(?: changes)?$/i }).click()
    await publicPage.reload()
    await expect(publicPage.locator('#main-content')).toContainText(
      'Body edited directly in the panel.',
    )
    await page.screenshot({ path: 'review/cms-published-test.png' })
    await update('pages', id, { _status: 'draft' })
    expect((await visitor.request.get(`/${marker}-panel`)).status()).toBe(404)
  })
  test('projects, residences, posts, categories, forms and all page blocks publish and update', async () => {
    const category = await create('categories', { title: marker, slug: marker })
    await editInPanel('categories', category.id, 'title', `${marker} UI category`)
    const project = await create('projects', {
      name: `${marker} Project`,
      slug: marker,
      location: 'QA test location',
      type: 'Residential',
      status: 'Completed',
      leasing: true,
      description: 'Temporary project description',
      cover: mediaId,
      gallery: [{ image: mediaId }],
      featured: false,
      heroTitle: 'Temporary hero',
      heroDescription: 'Temporary description',
      order: 99,
      seoTitle: 'Temporary project SEO | Patak Holdings',
      seoDescription: 'Temporary project SEO description',
      _status: 'draft',
    })
    expect((await visitor.request.get(`/projects/${marker}`)).status()).toBe(404)
    await update('projects', project.id, { _status: 'published' })
    await editInPanel('projects', project.id, 'name', `${marker} UI project`, true)
    await publicPage.goto(`/projects/${marker}`)
    await expect(publicPage.locator('main')).toContainText('Temporary project description')
    await update('projects', project.id, {
      description: 'Updated project description',
      gallery: [{ image: mediaId }, { image: mediaId }],
    })
    await publicPage.reload()
    await expect(publicPage.locator('main')).toContainText('Updated project description')
    const unit = await create('units', {
      code: marker,
      project: project.id,
      availability: 'available',
      bedrooms: 3,
      bathrooms: 2,
      carSpaces: 2,
      area: 1500,
      areaUnit: 'sq ft',
      monthlyRent: 1234,
      currency: 'USD',
      showPrice: false,
      floorPlan: mediaId,
      features: [{ text: 'Temporary feature' }],
      _status: 'published',
    })
    await editInPanel('units', unit.id, 'code', `${marker}-ui`, true)
    expect(
      (await json(await visitor.request.get(`/api/units/${unit.id}`))).monthlyRent,
    ).toBeUndefined()
    await update('units', unit.id, { showPrice: true, availability: 'inquire' })
    expect((await json(await visitor.request.get(`/api/units/${unit.id}`))).monthlyRent).toBe(1234)
    const post = await create('posts', {
      title: `${marker} Story`,
      slug: marker,
      excerpt: 'Temporary story excerpt',
      heroImage: mediaId,
      content: rich('Temporary article body'),
      categories: [category.id],
      authors: [adminId],
      relatedProject: project.id,
      meta: {
        title: 'Temporary story SEO | Patak Holdings',
        description: 'Temporary SEO summary',
        image: mediaId,
      },
      _status: 'draft',
    })
    expect((await visitor.request.get(`/posts/${marker}`)).status()).toBe(404)
    await update('posts', post.id, { _status: 'published' })
    await editInPanel('posts', post.id, 'title', `${marker} UI story`, true)
    await publicPage.goto(`/posts/${marker}`)
    await expect(publicPage.locator('main')).toContainText('Temporary article body')
    await expect(publicPage).toHaveTitle('Temporary story SEO | Patak Holdings')
    const form = await create('forms', {
      title: marker,
      fields: [
        {
          blockType: 'text',
          name: 'visitorName',
          label: 'QA visitor name',
          required: true,
          width: 100,
        },
        { blockType: 'email', name: 'email', label: 'QA email', required: true, width: 100 },
      ],
      submitButtonLabel: 'Submit QA form',
      confirmationType: 'message',
      confirmationMessage: rich('QA form received'),
      emails: [],
    })
    await editInPanel('forms', form.id, 'title', `${marker} UI form`)
    const blocks = [
      {
        blockType: 'content',
        columns: [
          { size: 'half', richText: rich('QA first column') },
          {
            size: 'half',
            richText: rich('QA second column'),
            enableLink: true,
            link: { type: 'custom', url: '/our-projects', label: 'QA column link' },
          },
        ],
      },
      { blockType: 'mediaBlock', media: mediaId },
      {
        blockType: 'cta',
        richText: rich('QA call to action'),
        links: [
          {
            link: {
              type: 'custom',
              url: '/contactus',
              label: 'QA CTA link',
              appearance: 'outline',
            },
          },
        ],
      },
      {
        blockType: 'archive',
        populateBy: 'selection',
        selectedDocs: [{ relationTo: 'posts', value: post.id }],
      },
      {
        blockType: 'formBlock',
        form: form.id,
        enableIntro: true,
        introContent: rich('QA form introduction'),
      },
    ]
    const doc = await create('pages', {
      title: marker,
      slug: marker,
      presentation: 'blocks',
      hero: { type: 'lowImpact', richText: rich('QA page heading', true) },
      layout: blocks,
      meta: {
        title: 'QA page SEO | Patak Holdings',
        description: 'QA description',
        image: mediaId,
      },
      _status: 'draft',
    })
    expect((await visitor.request.get(`/${marker}`)).status()).toBe(404)
    const preview = await context.request.get(
      `/next/preview?${new URLSearchParams({ path: `/${marker}`, previewSecret: process.env.PREVIEW_SECRET || '' })}`,
    )
    expect(preview.ok()).toBeTruthy()
    expect(await preview.text()).toContain('QA first column')
    await context.request.get('/next/exit-preview')
    await update('pages', doc.id, { _status: 'published' })
    await publicPage.goto(`/${marker}`)
    for (const text of [
      'QA page heading',
      'QA first column',
      'QA second column',
      'QA call to action',
      'QA form introduction',
    ])
      await expect(publicPage.locator('#main-content')).toContainText(text)
    await expect(publicPage.getByRole('link', { name: 'QA CTA link' })).toHaveAttribute(
      'href',
      '/contactus',
    )
    await publicPage.getByLabel('QA visitor name').fill('Temporary visitor')
    await publicPage.getByLabel('QA email').fill('qa@example.invalid')
    await publicPage.getByRole('button', { name: 'Submit QA form' }).click()
    await expect(publicPage.getByText('QA form received')).toBeVisible()
    const submissions = await json(
      await context.request.get(`/api/form-submissions?where[form][equals]=${form.id}`),
    )
    expect(submissions.docs).toHaveLength(1)
    expect(
      submissions.docs[0].submissionData.every(
        (answer: { field: string }) => !/^\d+$/.test(answer.field),
      ),
    ).toBe(true)
    ids.push({ collection: 'form-submissions', id: submissions.docs[0].id })
    await update('pages', doc.id, {
      layout: [blocks[2], blocks[0], blocks[1], blocks[3], blocks[4]],
    })
    await publicPage.reload()
    expect(await publicPage.locator('#main-content').innerText()).toMatch(
      /QA call to action[\s\S]*QA first column/,
    )
    for (const type of ['mediumImpact', 'highImpact']) {
      await update('pages', doc.id, {
        hero: { type, richText: rich(`QA ${type}`, true), media: mediaId },
      })
      await publicPage.reload()
      await expect(
        publicPage.getByRole('heading', { name: `QA ${type}`, exact: true }),
      ).toBeVisible()
    }
    await update('pages', doc.id, { hero: { type: 'none' } })
    await publicPage.reload()
    await expect(publicPage.getByText('QA first column')).toBeVisible()
    const versions = await json(
      await context.request.get(`/api/pages/versions?where[parent][equals]=${doc.id}`),
    )
    expect(versions.totalDocs).toBeGreaterThan(1)
    const prior = versions.docs.find(
      (item: { version: { hero?: { type?: string }; _status?: string } }) =>
        item.version.hero?.type === 'lowImpact' && item.version._status === 'published',
    )
    expect(prior).toBeTruthy()
    await json(await context.request.post(`/api/pages/versions/${prior.id}`))
    await publicPage.reload()
    await expect(
      publicPage.getByRole('heading', { name: 'QA page heading', exact: true }),
    ).toBeVisible()
    await update('posts', post.id, { _status: 'draft' })
    expect((await visitor.request.get(`/posts/${marker}`)).status()).toBe(404)
    const leasing = await json(
      await visitor.request.post('/api/leasing', {
        data: {
          name: 'Temporary leasing QA',
          email: 'qa@example.invalid',
          project: marker,
          unit: unit.id,
          contactPreference: 'email',
          message: 'Temporary test',
          idempotencyKey: randomUUID(),
        },
      }),
    )
    const records = await json(
      await context.request.get(
        `/api/leasing-requests?where[reference][equals]=${leasing.reference}`,
      ),
    )
    expect(records.docs).toHaveLength(1)
    const lease = records.docs[0]
    ids.push({ collection: 'leasing-requests', id: lease.id })
    await update('leasing-requests', lease.id, {
      status: 'viewing',
      assignedTo: adminId,
      followUpAt: new Date().toISOString(),
      internalNotes: 'QA follow-up note',
    })
    await editInPanel('leasing-requests', lease.id, 'internalNotes', 'QA follow-up edited in panel')
    expect(
      (await json(await context.request.get(`/api/leasing-requests/${lease.id}`))).internalNotes,
    ).toBe('QA follow-up edited in panel')
    expect((await visitor.request.get(`/api/leasing-requests/${lease.id}`)).status()).toBe(403)
    await update('media', mediaId, {
      alt: 'QA updated alt text',
      kind: 'photograph',
      project: project.id,
      caption: rich('QA media caption'),
      focalX: 40,
      focalY: 60,
    })
    await editInPanel('media', mediaId, 'alt', 'QA alt edited in panel')
    expect((await json(await context.request.get(`/api/media/${mediaId}`))).alt).toBe(
      'QA alt edited in panel',
    )
    expect((await context.request.delete(`/api/media/${mediaId}`)).status()).toBe(409)
    const redirect = await create('redirects', {
      from: `/${marker}-redirect`,
      to: { type: 'custom', url: '/our-projects' },
    })
    expect(redirect.id).toBeTruthy()
    await publicPage.goto(`/${marker}-redirect`)
    await expect(publicPage).toHaveURL(/\/our-projects$/)
    const editor = await create('users', {
      email: `${marker}-editor@example.invalid`,
      password: randomUUID(),
      name: 'Temporary editor',
      role: 'editor',
    })
    await editInPanel('users', editor.id, 'name', 'QA user edited in panel')
    expect((await json(await context.request.get(`/api/users/${editor.id}`))).role).toBe('editor')
  })
  test('globals and their public output update and restore', async () => {
    for (const slug of ['site-settings', 'header', 'footer']) {
      const original = await json(await context.request.get(`/api/globals/${slug}?depth=0`))
      const data =
        slug === 'site-settings'
          ? Object.fromEntries(
              [
                'name',
                'phone',
                'address',
                'logo',
                'fallbackContent',
                'homeTitle',
                'homeDescription',
                'introTitle',
                'introBody',
                'socialLinks',
              ].map((key) => [key, original[key]]),
            )
          : { navItems: original.navItems || [] }
      globals.push({ slug, data })
      const updateData =
        slug === 'site-settings'
          ? {
              phone: marker,
              homeDescription: 'Temporary home description',
              introTitle: 'Temporary intro title',
              introBody: 'Temporary intro body',
            }
          : { navItems: [{ link: { type: 'custom', url: '/our-projects', label: marker } }] }
      await json(await context.request.post(`/api/globals/${slug}`, { data: updateData }))
      await publicPage.goto('/')
      if (slug === 'site-settings')
        await expect(publicPage.locator('footer').getByText(marker, { exact: true })).toBeVisible()
      else
        await expect(
          publicPage
            .locator(slug === 'header' ? 'header' : 'footer')
            .getByRole('link', { name: marker, exact: true }),
        ).toHaveAttribute('href', '/our-projects')
      await json(await context.request.post(`/api/globals/${slug}`, { data }))
      globals.pop()
    }
  })
})
